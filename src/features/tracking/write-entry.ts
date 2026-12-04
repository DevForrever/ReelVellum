import { and, eq } from 'drizzle-orm'
import type { Movie } from '@/entities/movie/types'
import type { getDb } from '@/shared/db/client'
import { entries, films } from '@/shared/db/schema'
import { updateForChange, type EntryChange } from './model'

export async function writeEntry(db: ReturnType<typeof getDb>, userId: string, movie: Movie, change: EntryChange) {
    return db.transaction(async (tx) => {
        await tx.insert(films).values(movie).onConflictDoNothing()
        // The upsert locks this user's film until commit, including on the first concurrent save.
        const [entry] = await tx
            .insert(entries)
            .values({ userId, movieId: movie.id })
            .onConflictDoUpdate({ target: [entries.userId, entries.movieId], set: { movieId: movie.id } })
            .returning()
        const now = new Date()
        const update = updateForChange(entry, change, now)
        if (typeof update === 'string') return { error: update }
        const owner = and(eq(entries.userId, userId), eq(entries.movieId, movie.id))
        const next = { ...entry, ...update }
        if (!next.favorite && !next.watchlist && !next.watchedAt) {
            await tx.delete(entries).where(owner)
        } else if (Object.keys(update).length) {
            await tx
                .update(entries)
                .set({ ...update, updatedAt: now })
                .where(owner)
        }
        return { error: null }
    })
}
