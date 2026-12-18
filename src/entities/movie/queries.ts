import 'server-only'
import { eq } from 'drizzle-orm'
import { getDb } from '@/shared/db/client'
import { films } from '@/shared/db/schema'
import type { CatalogFilters } from './filters'
import { filterSelection, selection } from './selection'
import { fetchCatalog, fetchCharts, fetchMovie } from './tmdb'

export async function getShelves() {
    const live = !!process.env.TMDB_READ_TOKEN
    const charts = live ? await fetchCharts().catch(() => null) : null
    if (charts) return { ...charts, source: 'tmdb' } as const
    if (live) return { source: 'unavailable', latestReleases: [] } as const
    const latestReleases = selection.toSorted((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    return { source: 'studio', latestReleases } as const
}

export async function getCatalog(filters: CatalogFilters) {
    const live = !!process.env.TMDB_READ_TOKEN
    const catalog = live ? await fetchCatalog(filters).catch(() => null) : null
    if (catalog) return { ...catalog, source: 'tmdb' } as const
    return { ...filterSelection(filters), source: live ? 'unavailable' : 'studio' } as const
}

async function findSavedMovie(id: number) {
    if (!process.env.DATABASE_URL) return null
    const [movie] = await getDb().select().from(films).where(eq(films.id, id))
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
