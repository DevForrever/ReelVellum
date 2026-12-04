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
        <section className='page'>
            <div className='page-heading'>
                <p className='eyebrow'>Discover</p>
                <h1>Film catalog</h1>
            </div>
            <CatalogForm key={catalogUrl(filters)} filters={filters} live={!!process.env.TMDB_READ_TOKEN} />
            {catalog.source !== 'tmdb' && (
                <p className='notice'>
                    {catalog.source === 'studio'
                        ? 'Browsing the open-film studio selection.'
                        : 'TMDB is temporarily unavailable. Showing matches from the studio selection.'}
                </p>
            )}
            <div className='section-head'>
                <h2>{filters.q ? 'Search results' : 'Browse films'}</h2>
                <Link className='text-link' href='/catalog'>
                    Reset filters
                </Link>
            </div>
            {catalog.movies.length ? (
                <div className='poster-grid'>
                    {catalog.movies.map((m) => (
                        <MovieCard movie={m} key={m.id} />
                    ))}
                </div>
            ) : (
                <div className='empty'>
                    <h3>No films found</h3>
                    <p>Try another title, year or genre.</p>
                </div>
            )}
            <nav className='pagination' aria-label='Catalog pages'>
                {filters.page > 1 && <Link href={catalogUrl({ ...filters, page: filters.page - 1 })}>Previous</Link>}
                {catalog.pages > 0 && (
                    <span>
                        Page {filters.page} of {catalog.pages}
                    </span>
                )}
                {filters.page < catalog.pages && (
                    <Link href={catalogUrl({ ...filters, page: filters.page + 1 })}>Next</Link>
                )}
            </nav>
        </section>
    )
}
