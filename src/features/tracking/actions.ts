'use server'

import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { getMovie } from '@/entities/movie/queries'
import type { Movie } from '@/entities/movie/types'
import { requireUser } from '@/shared/auth/server'
import { getDb } from '@/shared/db/client'
import { entries, films } from '@/shared/db/schema'
import { entryChange, updateForChange, type EntryChange } from './model'

function writeEntry(userId: string, movie: Movie, change: EntryChange) {
    return getDb().transaction(async (tx) => {
        await tx.insert(films).values(movie).onConflictDoNothing()
        // The upsert locks this user's film until commit, including on the first concurrent save.
        const [entry] = await tx
            .insert(entries)
            .values({ userId, movieId: movie.id })
            .onConflictDoUpdate({ target: [entries.userId, entries.movieId], set: { movieId: movie.id } })
            .returning()

        const now = new Date()
        const update = updateForChange(entry, change, now)
        if (typeof update === 'string') return update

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
        return null
    })
}

export async function changeEntry(input: EntryChange) {
    const parsed = entryChange.safeParse(input)
    if (!parsed.success) return { error: 'Choose a valid film, rating and review of up to 3,000 characters.' }
    const change = parsed.data
    const moviePath = '/movies/' + change.movieId
    const user = await requireUser(moviePath)

    try {
        const movie = await getMovie(change.movieId)
        if (!movie) return { error: 'This film is unavailable.' }
        const error = await writeEntry(user.id, movie, change)
        if (error) return { error }
    } catch {
        return { error: 'Your entry could not be saved. Please try again.' }
    }
    for (const path of [moviePath, '/library', '/profile', '/']) revalidatePath(path)
    return { error: null }
}
