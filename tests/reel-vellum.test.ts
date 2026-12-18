import { expect, test } from 'bun:test'
import { catalogFilters, catalogUrl } from '@/entities/movie/filters'
import { filterSelection } from '@/entities/movie/selection'
import { returnPath } from '@/features/account/return-path'
import { entryChange, updateForChange } from '@/features/tracking/model'

test('catalog links encode the title and omit invalid filters and defaults', () => {
    const filters = catalogFilters.parse({ q: '  A & B ', year: '2020', genre: '1', sort: 'unknown', page: '501' })
    expect(catalogUrl(filters)).toBe('/catalog?q=A+%26+B&year=2020')
    expect(catalogUrl(catalogFilters.parse({}))).toBe('/catalog')
})

test('studio search combines title, genre and release year before pagination', () => {
    const filters = catalogFilters.parse({ q: 'SP', genre: '12' })
    const { movies } = filterSelection(filters)
    expect(movies.map((movie) => movie.title)).toEqual(['Spring'])
    expect(filterSelection({ ...filters, year: 2010 })).toEqual({ movies: [], pages: 0 })
    expect(filterSelection({ ...filters, page: 2 })).toEqual({ movies: [], pages: 1 })
})

test('after sign-in only supported internal destinations are allowed', () => {
    expect(returnPath('/movies/45745')).toBe('/movies/45745')
    expect(returnPath('/library?tab=reviews')).toBe('/library?tab=reviews')
    expect(returnPath('//example.org')).toBe('/profile')
    expect(returnPath('/library?tab=unknown')).toBe('/profile')
    expect(returnPath(['/library'])).toBe('/profile')
})

const now = new Date(1000)
const entry = {
    userId: 'user',
    movieId: 45745,
    watchlist: true,
    favorite: false,
    watchedAt: null,
    rating: null,
    review: null,
    reviewedAt: null,
    updatedAt: new Date(0)
}
const journal = { kind: 'journal', movieId: entry.movieId, rating: 5, review: '' } as const

test('journal rejects invalid ratings and oversized reviews', () => {
    expect(entryChange.safeParse({ ...journal, rating: 0 }).success).toBe(false)
    expect(entryChange.safeParse({ ...journal, rating: 6 }).success).toBe(false)
    expect(entryChange.safeParse({ ...journal, review: 'x'.repeat(3001) }).success).toBe(false)
})

test('a first rating or review moves a film from watchlist to watched', () => {
    const watched = { watchedAt: now, watchlist: false }
    expect(updateForChange(entry, journal, now)).toEqual({ ...watched, rating: 5, review: null })
    const review = entryChange.parse({ ...journal, rating: null, review: '  Great  ' })
    expect(updateForChange(entry, review, now)).toEqual({ ...watched, rating: null, review: 'Great', reviewedAt: now })
})

test('clearing the journal preserves the watched date and allows removing it separately', () => {
    const watched = { ...entry, watchlist: false, watchedAt: new Date(0) }
    const reviewed = { ...watched, review: 'Great', reviewedAt: new Date(0) }
    const remove = { kind: 'watched', movieId: entry.movieId, active: false } as const
    expect(updateForChange({ ...watched, rating: 5 }, remove, now)).toContain('Clear your rating and review')
    expect(updateForChange(reviewed, remove, now)).toContain('Clear your rating and review')
    const clear = { ...journal, rating: null }
    expect(updateForChange(reviewed, clear, now)).toEqual({ review: null, rating: null, reviewedAt: null })
    expect(updateForChange(watched, remove, now)).toEqual({ watchedAt: null })
})
