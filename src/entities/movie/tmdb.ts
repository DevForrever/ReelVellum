import 'server-only'
import { cacheLife } from 'next/cache'
import { z } from 'zod'
import type { CatalogFilters } from './filters'
import type { Movie, MovieSummary } from './types'

const imagePath = z
    .string()
    .regex(/^\/[\w.-]+$/)
    .nullish()
const summarySchema = z.object({
    id: z.number().int().positive(),
    title: z.string(),
    adult: z.boolean(),
    overview: z.string().nullish(),
    release_date: z.string().nullish(),
    genre_ids: z.array(z.number()).default([]),
    poster_path: imagePath,
    backdrop_path: imagePath,
    vote_average: z.number().min(0).max(10),
    vote_count: z.number().int().nonnegative()
})
const pageSchema = z.object({ results: z.array(summarySchema), total_pages: z.number().int().nonnegative() })
const detailSchema = summarySchema.extend({
    runtime: z.number().nullish(),
    genres: z.array(z.object({ id: z.number() })),
    credits: z.object({
        cast: z.array(z.object({ name: z.string(), character: z.string() })),
        crew: z.array(z.object({ name: z.string(), job: z.string() }))
    })
})

function toMovieSummary(raw: z.infer<typeof summarySchema>): MovieSummary {
    return {
        id: raw.id,
        title: raw.title,
        overview: raw.overview ?? '',
        releaseDate: raw.release_date ?? '',
        genreIds: raw.genre_ids,
        rating: raw.vote_count ? raw.vote_average : null,
        poster: raw.poster_path ? 'https://image.tmdb.org/t/p/w500' + raw.poster_path : null,
        backdrop: raw.backdrop_path ? 'https://image.tmdb.org/t/p/w1280' + raw.backdrop_path : null
    }
}

async function request(path: string, params: URLSearchParams): Promise<unknown> {
    params.set('language', 'en-US')
    const response = await fetch(`https://api.themoviedb.org/3/${path}?${params}`, {
        headers: { Authorization: `Bearer ${process.env.TMDB_READ_TOKEN}` },
        signal: AbortSignal.timeout(7000)
    })
    if (response.status === 404) return null
    if (!response.ok) throw new Error(`TMDB is unavailable (HTTP ${response.status}).`)
    return response.json()
}

async function fetchMoviePage(path: string, params = new URLSearchParams()) {
    const page = pageSchema.parse(await request(path, params))
    const movies = page.results.filter((movie) => !movie.adult).map(toMovieSummary)
    return { movies, pages: Math.min(page.total_pages, 500) }
}

export async function fetchCharts() {
    'use cache'
    cacheLife('hours')
    const [popular, trending] = await Promise.all([
        fetchMoviePage('movie/popular'),
        fetchMoviePage('trending/movie/week')
    ])
    return { popular: popular.movies, trending: trending.movies }
}

export async function fetchCatalog(filters: CatalogFilters) {
    'use cache'
    cacheLife('minutes')
    const params = new URLSearchParams({ page: String(filters.page), include_adult: 'false' })
    if (filters.year) params.set('primary_release_year', String(filters.year))
    if (filters.q) {
        params.set('query', filters.q)
        return fetchMoviePage('search/movie', params)
    }
    const order = { popular: 'popularity.desc', newest: 'primary_release_date.desc', rating: 'vote_average.desc' }
    params.set('sort_by', order[filters.sort])
    if (filters.genre) params.set('with_genres', String(filters.genre))
    if (filters.sort === 'rating') params.set('vote_count.gte', '50')
    if (filters.sort === 'newest') params.set('primary_release_date.lte', new Date().toISOString().slice(0, 10))
    return fetchMoviePage('discover/movie', params)
}

export async function fetchMovie(id: number): Promise<Movie | null> {
    'use cache'
    cacheLife('hours')
    const payload = await request('movie/' + id, new URLSearchParams({ append_to_response: 'credits' }))
    if (payload === null) return null
    const movie = detailSchema.parse(payload)
    if (movie.adult) return null
    const directors = movie.credits.crew.filter((person) => person.job === 'Director').map((person) => person.name)

    return {
        ...toMovieSummary(movie),
        genreIds: movie.genres.map((genre) => genre.id),
        runtime: movie.runtime || null,
        director: directors.join(', ') || null,
        cast: movie.credits.cast.slice(0, 12)
    }
}
