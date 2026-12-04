import 'server-only'
import { eq } from 'drizzle-orm'
import { getDb } from '@/shared/db/client'
import { films } from '@/shared/db/schema'
import { filterSelection, type CatalogFilters } from './filters'
import { selection } from './selection'
import { fetchCatalog, fetchCharts, fetchMovie } from './tmdb'

export async function getShelves() {
    if (process.env.TMDB_READ_TOKEN) {
        try {
            const charts = await fetchCharts()
            return { source: 'tmdb' as const, first: charts.trending, second: charts.popular }
        } catch {
            return { source: 'unavailable' as const, first: selection, second: [] }
        }
    }
    return {
        source: 'studio' as const,
        first: selection,
        second: [...selection].sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    }
}

export async function getCatalog(filters: CatalogFilters) {
    if (process.env.TMDB_READ_TOKEN) {
        try {
            return { ...(await fetchCatalog(filters)), source: 'tmdb' as const }
        } catch {
            return { ...filterSelection(selection, filters), source: 'unavailable' as const }
        }
    }
    return { ...filterSelection(selection, filters), source: 'studio' as const }
}

export async function getMovie(id: number) {
    const studioFilm = selection.find((movie) => movie.id === id)
    if (studioFilm) return studioFilm
    let serviceFailed = false
    if (process.env.TMDB_READ_TOKEN) {
        try {
            return await fetchMovie(id)
        } catch {
            serviceFailed = true
        }
    }
    if (process.env.DATABASE_URL) {
        const [saved] = await getDb().select().from(films).where(eq(films.id, id)).limit(1)
        if (saved) return saved
    }
    if (serviceFailed) throw new Error('Film information is temporarily unavailable.')
    return null
}
