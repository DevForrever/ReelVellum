import { z } from 'zod'
import { movieIdSchema } from '@/entities/movie/filters'
import type { LibraryEntry } from '@/entities/library/model'

export const entryChange = z.discriminatedUnion('kind', [
    z.object({ movieId: movieIdSchema, kind: z.enum(['favorite', 'watchlist', 'watched']), active: z.boolean() }),
    z.object({
        movieId: movieIdSchema,
        kind: z.literal('journal'),
        rating: z.number().int().min(1).max(5).nullable(),
        review: z.string().trim().max(3000)
    })
])
export type EntryChange = z.infer<typeof entryChange>
type EntryUpdate = Partial<
    Pick<LibraryEntry, 'watchlist' | 'favorite' | 'watchedAt' | 'rating' | 'review' | 'reviewedAt'>
>

export function updateForChange(entry: LibraryEntry, change: EntryChange, now: Date): EntryUpdate | string {
    switch (change.kind) {
        case 'watchlist':
        case 'favorite':
            return entry[change.kind] === change.active ? {} : { [change.kind]: change.active }

        case 'watched':
            if (Boolean(entry.watchedAt) === change.active) return {}
            if (change.active) return { watchedAt: now, watchlist: false }
            if (entry.review || entry.rating) {
                return 'Clear your rating and review before removing this film from watched history.'
            }
            return { watchedAt: null }

        case 'journal': {
            const { rating } = change
            const review = change.review || null
            if (review === entry.review && rating === entry.rating) return {}

            const update: EntryUpdate = { review, rating }
            if (review !== entry.review) update.reviewedAt = review ? now : null
            if (!entry.watchedAt && (review || rating)) {
                update.watchedAt = now
                update.watchlist = false
            }
            return update
        }
    }
}
