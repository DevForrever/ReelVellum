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
            return { source: 'tmdb' as const, ...(await fetchCharts()) }
        } catch {
            return { source: 'unavailable' as const, latestReleases: [] }
        }
    }
    return {
        source: 'studio' as const,
        latestReleases: selection.toSorted((a, b) => b.releaseDate.localeCompare(a.releaseDate))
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

async function findSavedMovie(id: number) {
    if (!process.env.DATABASE_URL) return null
    const [movie] = await getDb().select().from(films).where(eq(films.id, id)).limit(1)
    return movie ?? null
}

export async function getMovie(id: number) {
    const studioFilm = selection.find((movie) => movie.id === id)
    if (studioFilm) return studioFilm
    if (!process.env.TMDB_READ_TOKEN) return findSavedMovie(id)

    try {
        return await fetchMovie(id)
    } catch {
        const saved = await findSavedMovie(id)
        if (saved) return saved
        throw new Error('Film information is temporarily unavailable.')
    }
}
