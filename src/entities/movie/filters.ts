import { z } from 'zod'
import { genres, type Movie } from './types'

export const movieIdSchema = z.coerce.number().int().positive().max(2147483647)
const filterSchema = z.object({
    q: z.string().trim().max(120).catch(''),
    genre: z.coerce
        .number()
        .int()
        .refine((id) => Object.hasOwn(genres, id))
        .catch(0),
    year: z.coerce.number().int().min(1870).max(2100).catch(0),
    sort: z.enum(['popular', 'newest', 'rating']).catch('popular'),
    page: z.coerce.number().int().min(1).max(500).catch(1)
})
export type CatalogFilters = z.infer<typeof filterSchema>
export type QueryParams = Record<string, string | string[] | undefined>

export function parseFilters(params: QueryParams) {
    return filterSchema.parse(params)
}

export function catalogUrl(filters: Partial<CatalogFilters> = {}) {
    const params = new URLSearchParams()
    if (filters.q) params.set('q', filters.q)
    if (filters.genre) params.set('genre', String(filters.genre))
    if (filters.year) params.set('year', String(filters.year))
    if (filters.sort && filters.sort !== 'popular') params.set('sort', filters.sort)
    if (filters.page && filters.page > 1) params.set('page', String(filters.page))
    return params.size ? '/catalog?' + params : '/catalog'
}

export function filterSelection(movies: Movie[], filters: CatalogFilters) {
    const query = filters.q.toLowerCase()
    const matches = movies.filter((movie) => {
        if (query && !movie.title.toLowerCase().includes(query)) return false
        if (filters.genre && !movie.genreIds.includes(filters.genre)) return false
        return !filters.year || movie.releaseDate.startsWith(String(filters.year))
    })

    if (filters.sort === 'newest') matches.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    if (filters.sort === 'rating') matches.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1))
    const pageSize = 20
    const start = (filters.page - 1) * pageSize
    return { movies: matches.slice(start, start + pageSize), pages: Math.ceil(matches.length / pageSize) }
}
