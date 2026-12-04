import { z } from 'zod'
import type { entries } from '@/shared/db/schema'

export type LibraryEntry = typeof entries.$inferSelect
export const librarySections = ['watchlist', 'favorites', 'watched', 'reviews'] as const
export type LibrarySection = (typeof librarySections)[number]
export function librarySection(value: unknown): LibrarySection {
    return z.enum(librarySections).catch('watchlist').parse(value)
}
