import type { Metadata } from 'next'
import Link from 'next/link'
import { catalogUrl, parseFilters } from '@/entities/movie/filters'
import { getCatalog } from '@/entities/movie/queries'
import { MovieCard } from '@/entities/movie/card'
import { CatalogForm } from '@/features/discover/catalog-form'

export const metadata: Metadata = { title: 'Film catalog' }

export default async function Catalog({ searchParams }: PageProps<'/catalog'>) {
    const filters = parseFilters(await searchParams)
    const catalog = await getCatalog(filters)
    return (
        <section className='page-content'>
            <div>
                <p className='section-label'>Discover</p>
                <h1 className='page-title'>Film catalog</h1>
            </div>
            <CatalogForm key={catalogUrl(filters)} filters={filters} live={catalog.source !== 'studio'} />
            {catalog.source !== 'tmdb' && (
                <p className='my-3 text-sm text-warning'>
                    {catalog.source === 'studio'
                        ? 'Browsing the open-film studio selection.'
                        : 'TMDB is temporarily unavailable. Showing matches from the studio selection.'}
                </p>
            )}
            <div className='mb-5.5 flex items-center justify-between gap-3.5 mobile:mb-4'>
                <h2 className='section-title'>{filters.q ? 'Search results' : 'Browse films'}</h2>
                <Link className='text-primary hover:underline' href='/catalog'>
                    Reset filters
                </Link>
            </div>
            {catalog.movies.length ? (
                <div className='movie-grid'>
                    {catalog.movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.id} />
                    ))}
                </div>
            ) : (
                <div className='empty-state'>
                    <h3>No films found</h3>
                    <p>Try another title, year or genre.</p>
                </div>
            )}
            <nav
                className='mt-8 flex items-center justify-center gap-5.5 text-muted-foreground'
                aria-label='Catalog pages'
            >
                {filters.page > 1 && (
                    <Link className='text-primary' href={catalogUrl({ ...filters, page: filters.page - 1 })}>
                        Previous
                    </Link>
                )}
                {catalog.pages > 0 && (
                    <span>
                        Page {filters.page} of {catalog.pages}
                    </span>
                )}
                {filters.page < catalog.pages && (
                    <Link className='text-primary' href={catalogUrl({ ...filters, page: filters.page + 1 })}>
                        Next
                    </Link>
                )}
            </nav>
        </section>
    )
}
