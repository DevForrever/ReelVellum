import { z } from 'zod'
import { genres } from './types'

export const movieIdSchema = z.coerce.number().int().positive().max(2147483647)
export const catalogFilters = z.object({
    q: z.string().trim().max(120).catch(''),
    genre: z.coerce
        .number()
        .int()
        .refine((id) => Object.hasOwn(genres, id))
        .catch(0),
    year: z.coerce.number().int().min(1870).max(2100).catch(0),
    sort: z.enum(['popular', 'newest', 'rating']).catch('popular'),
    page: z.coerce.number().int().min(1).max(500).catch(1)
})
export type CatalogFilters = z.infer<typeof catalogFilters>

export function catalogUrl({ q, genre, year, sort, page }: CatalogFilters) {
    const params = new URLSearchParams()
    if (q) params.set('q', q)
    if (genre) params.set('genre', String(genre))
    if (year) params.set('year', String(year))
    if (sort !== 'popular') params.set('sort', sort)
    if (page > 1) params.set('page', String(page))
    return params.size ? '/catalog?' + params : '/catalog'
}
