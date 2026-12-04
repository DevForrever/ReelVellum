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

export function getLibrary(userId: string, section: LibrarySection) {
    const conditions = {
        watchlist: eq(entries.watchlist, true),
        favorites: eq(entries.favorite, true),
        watched: isNotNull(entries.watchedAt),
        reviews: isNotNull(entries.review)
    }
    const date =
        section === 'watched' ? entries.watchedAt : section === 'reviews' ? entries.reviewedAt : entries.updatedAt
    return getDb()
        .select({ movie: films, entry: entries })
        .from(entries)
        .innerJoin(films, eq(entries.movieId, films.id))
        .where(and(eq(entries.userId, userId), conditions[section]))
        .orderBy(desc(date), desc(entries.movieId))
}

export async function getStats(userId: string) {
    const [stats] = await getDb()
        .select({
            watchlist: sql<number>`count(*) filter (where ${entries.watchlist})`.mapWith(Number),
            favorites: sql<number>`count(*) filter (where ${entries.favorite})`.mapWith(Number),
            watched: count(entries.watchedAt),
            reviews: count(entries.review)
        })
        .from(entries)
        .where(eq(entries.userId, userId))
    return stats
}

export function getReviews(movieId: number) {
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
