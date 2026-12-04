import { expect, test } from 'bun:test'
import { updateForChange, entryChange } from '@/features/tracking/model'
import { returnPath } from '@/features/account/return-path'
import { filterSelection, parseFilters } from '@/entities/movie/filters'
import { selection } from '@/entities/movie/selection'
const now = new Date('2026-01-02')
const entry = {
    movieId: 1,
    userId: 'reader',
    watchlist: true,
    favorite: false,
    review: null,
    rating: null,
    reviewedAt: null,
    watchedAt: null,
    updatedAt: now
}
test('writing a review records the first viewing and removes the queued film', () => {
    expect(
        updateForChange(entry, { movieId: 1, kind: 'journal', rating: 4, review: 'A memorable image.' }, now)
    ).toEqual({ watchlist: false, review: 'A memorable image.', rating: 4, reviewedAt: now, watchedAt: now })
})
test('a repeated watch does not change the viewing date', () => {
    expect(
        updateForChange({ ...entry, watchedAt: now }, { movieId: 1, kind: 'watched', active: true }, new Date())
    ).toEqual({})
})
test('a viewing with a rating requires explicit removal of the rating', () => {
    expect(
        typeof updateForChange(
            { ...entry, watchedAt: now, rating: 3 },
            { movieId: 1, kind: 'watched', active: false },
            now
        )
    ).toBe('string')
})
test('out-of-range ratings and oversized reviews are rejected', () => {
    expect(entryChange.safeParse({ movieId: 1, kind: 'journal', rating: 6, review: '' }).success).toBe(false)
    expect(entryChange.safeParse({ movieId: 1, kind: 'journal', rating: null, review: 'a'.repeat(3001) }).success).toBe(
        false
    )
})
test('return destinations stay inside supported app routes', () => {
    expect(returnPath('//example.com')).toBe('/profile')
    expect(returnPath('/movies/45745')).toBe('/movies/45745')
})
test('studio catalog combines title, year and genre and normalizes invalid pages', () => {
    const filters = parseFilters({ q: 'sInTel', year: '2010', genre: '14', page: '-2' })
    expect(filters.page).toBe(1)
    expect(filterSelection(selection, filters).movies.map((m) => m.title)).toEqual(['Sintel'])
})
