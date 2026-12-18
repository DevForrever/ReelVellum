import Link from 'next/link'
import { catalogFilters, catalogUrl } from '@/entities/movie/filters'
import { getCatalog } from '@/entities/movie/queries'
import { MovieGrid } from '@/entities/movie/card'
import { CatalogForm } from '@/features/discover/catalog-form'

export const metadata = { title: 'Film catalog' }

export default async function Catalog({ searchParams }: PageProps<'/catalog'>) {
    const filters = catalogFilters.parse(await searchParams)
    const { page } = filters
    const { movies, pages, source } = await getCatalog(filters)

    return (
        <section className='page-content'>
            <p className='section-label'>Discover</p>
            <h1 className='page-title'>Film catalog</h1>
            <CatalogForm key={catalogUrl(filters)} filters={filters} live={source !== 'studio'} />
            {source !== 'tmdb' && (
                <p className='my-3 text-sm text-warning'>
                    {source === 'studio'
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
            {movies.length ? (
                <MovieGrid movies={movies} />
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
                {page > 1 && (
                    <Link className='text-primary' href={catalogUrl({ ...filters, page: page - 1 })}>
                        Previous
                    </Link>
                )}
                {pages > 0 && (
                    <span>
                        Page {page} of {pages}
                    </span>
                )}
                {page < pages && (
                    <Link className='text-primary' href={catalogUrl({ ...filters, page: page + 1 })}>
                        Next
                    </Link>
                )}
            </nav>
        </section>
    )
}
