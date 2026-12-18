import 'server-only'
import { and, count, desc, eq, inArray, isNotNull, sql } from 'drizzle-orm'
import { getDb } from '@/shared/db/client'
import { entries, films, user } from '@/shared/db/schema'
import type { LibrarySection } from './model'

export async function getEntry(userId: string, movieId: number) {
    const [entry] = await getDb()
        .select()
        .from(entries)
        .where(and(eq(entries.userId, userId), eq(entries.movieId, movieId)))
    return entry ?? null
}

export async function watchlistedIds(userId: string, ids: number[]) {
    if (!ids.length) return []
    const rows = await getDb()
        .select({ id: entries.movieId })
        .from(entries)
        .where(and(eq(entries.userId, userId), eq(entries.watchlist, true), inArray(entries.movieId, ids)))
    return rows.map((row) => row.id)
}

const sections = {
    watchlist: { condition: eq(entries.watchlist, true), sortDate: entries.updatedAt },
    favorites: { condition: eq(entries.favorite, true), sortDate: entries.updatedAt },
    watched: { condition: isNotNull(entries.watchedAt), sortDate: entries.watchedAt },
    reviews: { condition: isNotNull(entries.review), sortDate: entries.reviewedAt }
}

export function getLibrary(userId: string, section: LibrarySection) {
    const { condition, sortDate } = sections[section]
    return getDb()
        .select({
            movie: {
                id: films.id,
                title: films.title,
                poster: films.poster,
                releaseDate: films.releaseDate,
                genreIds: films.genreIds,
                rating: films.rating
            },
            rating: entries.rating,
            watchedAt: entries.watchedAt,
            review: entries.review
        })
        .from(entries)
        .innerJoin(films, eq(entries.movieId, films.id))
        .where(and(eq(entries.userId, userId), condition))
        .orderBy(desc(sortDate), desc(entries.movieId))
}

export async function getStats(userId: string) {
    const [stats] = await getDb()
        .select({
            watchlist: sql`count(*) filter (where ${entries.watchlist})`.mapWith(Number),
            favorites: sql`count(*) filter (where ${entries.favorite})`.mapWith(Number),
            watched: count(entries.watchedAt),
            reviews: count(entries.review)
        })
        .from(entries)
        .where(eq(entries.userId, userId))
    return stats
}

export async function getReviews(movieId: number) {
    if (!process.env.DATABASE_URL) return []
    return getDb()
        .select({
            userId: user.id,
            name: user.name,
            rating: entries.rating,
            text: entries.review,
            date: entries.reviewedAt
        })
        .from(entries)
        .innerJoin(user, eq(user.id, entries.userId))
        .where(and(eq(entries.movieId, movieId), isNotNull(entries.review)))
        .orderBy(desc(entries.reviewedAt), entries.userId)
        .limit(30)
}
