import { z } from 'zod'
import type { entries } from '@/shared/db/schema'

export type LibraryEntry = typeof entries.$inferSelect

export const librarySections = ['watchlist', 'favorites', 'watched', 'reviews'] as const
export const librarySection = z.enum(librarySections).catch('watchlist')
export type LibrarySection = z.infer<typeof librarySection>
