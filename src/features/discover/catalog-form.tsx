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
        <form
            action='/catalog'
            className='mt-[25px] mb-[35px] grid grid-cols-[2fr_1fr_1.2fr_1.2fr_auto] items-end gap-3 rounded-xl border border-border bg-card p-5 tablet:grid-cols-[2fr_1fr_1fr] mobile:grid-cols-2 mobile:p-3.5'
        >
            <label className='mobile:col-span-full grid gap-[7px] text-sm/[1.5] font-[550]'>
                Film title
                <Input
                    className='mobile:text-base/[1.5]'
                    type='search'
                    id='film-search'
                    name='q'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search by film title'
                    maxLength={120}
                />
            </label>
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Release year
                <Input
                    className='mobile:text-base/[1.5]'
                    name='year'
                    type='number'
                    min='1870'
                    max='2100'
                    placeholder='Any year'
                    defaultValue={filters.year || ''}
                />
            </label>
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Genre
                <select
                    className='block w-full min-w-0 rounded-[7px] border border-border bg-background px-3 py-2.5 font-normal text-foreground disabled:opacity-55 mobile:text-base/[1.5]'
                    disabled={titleSearch}
                    name='genre'
                    defaultValue={filters.genre || ''}
                >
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
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Sort by
                <select
                    className='block w-full min-w-0 rounded-[7px] border border-border bg-background px-3 py-2.5 font-normal text-foreground disabled:opacity-55 mobile:text-base/[1.5]'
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
                <p className='text-[0.85rem] text-muted-foreground col-span-full'>
                    TMDB title searches use relevance. Clear the title to browse by genre or sort order.
                </p>
            )}
        </form>
    )
}
