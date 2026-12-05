'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { genres } from '@/entities/movie/types'
import type { CatalogFilters } from '@/entities/movie/filters'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'

const genreOptions = Object.entries(genres).sort(([, left], [, right]) => left.localeCompare(right))

export function CatalogForm({ filters, live }: { filters: CatalogFilters; live: boolean }) {
    const [query, setQuery] = useState(filters.q)
    const titleSearch = live && !!query.trim()
    return (
        <form
            action='/catalog'
            className='mt-6 mb-9 grid grid-cols-[2fr_1fr_1.2fr_1.2fr_auto] items-end gap-3 rounded-xl border border-border bg-card p-5 tablet:grid-cols-[2fr_1fr_1fr] mobile:grid-cols-2 mobile:p-3.5'
        >
            <label className='mobile:col-span-full field-label'>
                Film title
                <Input
                    className='mobile:text-base'
                    type='search'
                    id='film-search'
                    name='q'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search by film title'
                    maxLength={120}
                />
            </label>
            <label className='field-label'>
                Release year
                <Input
                    className='mobile:text-base'
                    name='year'
                    type='number'
                    min='1870'
                    max='2100'
                    placeholder='Any year'
                    defaultValue={filters.year || ''}
                />
            </label>
            <label className='field-label'>
                Genre
                <select
                    className='form-control mobile:text-base'
                    disabled={titleSearch}
                    name='genre'
                    defaultValue={filters.genre || ''}
                >
                    <option value=''>All genres</option>
                    {genreOptions.map(([id, name]) => (
                        <option key={id} value={id}>
                            {name}
                        </option>
                    ))}
                </select>
            </label>
            <label className='field-label'>
                Sort by
                <select
                    className='form-control mobile:text-base'
                    name='sort'
                    key={String(titleSearch)}
                    disabled={titleSearch}
                    defaultValue={titleSearch ? 'relevance' : filters.sort}
                >
                    {titleSearch && <option value='relevance'>Relevance</option>}
                    <option value='popular'>{live ? 'Popularity' : 'Studio order'}</option>
                    <option value='newest'>Newest first</option>
                    <option value='rating'>Highest rated</option>
                </select>
            </label>
            <Button>
                <Search />
                Search
            </Button>
            {titleSearch && (
                <p className='text-sm text-muted-foreground col-span-full'>
                    TMDB title searches use relevance. Clear the title to browse by genre or sort order.
                </p>
            )}
        </form>
    )
}
