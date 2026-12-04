'use client'
import { useState } from 'react'
import { Search } from 'lucide-react'
import { genres } from '@/entities/movie/types'
import type { CatalogFilters } from '@/entities/movie/filters'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
export function CatalogForm({ filters, live }: { filters: CatalogFilters; live: boolean }) {
    const [query, setQuery] = useState(filters.q)
    const titleSearch = live && !!query.trim()
    return (
        <form action='/catalog' className='filter-form'>
            <label className='search-field'>
                Film title
                <Input
                    type='search'
                    id='film-search'
                    name='q'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search by film title'
                    maxLength={120}
                />
            </label>
            <label>
                Release year
                <Input
                    name='year'
                    type='number'
                    min='1870'
                    max='2100'
                    placeholder='Any year'
                    defaultValue={filters.year || ''}
                />
            </label>
            <label>
                Genre
                <select className='field' disabled={titleSearch} name='genre' defaultValue={filters.genre || ''}>
                    <option value=''>All genres</option>
                    {Object.entries(genres)
                        .sort((a, b) => a[1].localeCompare(b[1]))
                        .map(([id, name]) => (
                            <option key={id} value={id}>
                                {name}
                            </option>
                        ))}
                </select>
            </label>
            <label>
                Sort by
                <select
                    className='field'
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
                <p className='form-help full'>
                    TMDB title searches use relevance. Clear the title to browse by genre or sort order.
                </p>
            )}
        </form>
    )
}
