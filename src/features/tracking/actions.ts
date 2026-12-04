'use server'

import { revalidatePath } from 'next/cache'
import { getMovie } from '@/entities/movie/queries'
import { requireUser } from '@/shared/auth/server'
import { getDb } from '@/shared/db/client'
import { entryChange, type EntryChange } from './model'
import { writeEntry } from './write-entry'

export async function changeEntry(input: EntryChange) {
    const parsed = entryChange.safeParse(input)
    if (!parsed.success) return { error: 'Choose a valid film, rating and review of up to 3,000 characters.' }
    const change = parsed.data
    const moviePath = '/movies/' + change.movieId
    const user = await requireUser(moviePath)
    try {
        const movie = await getMovie(change.movieId)
        if (!movie) return { error: 'This film is unavailable.' }
        const saved = await writeEntry(getDb(), user.id, movie, change)
        if (saved.error) return saved
    } catch {
        return { error: 'Your entry could not be saved. Please try again.' }
    }
    revalidatePath(moviePath)
    revalidatePath('/library')
    revalidatePath('/profile')
    revalidatePath('/')
    return { error: null }
}
