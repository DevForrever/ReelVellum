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
        <section className='min-h-[55vh] py-[45px] mobile:py-7'>
            <div>
                <p className='flex items-center gap-2 text-[0.72rem] font-[650] tracking-[0.17em] text-primary uppercase'>
                    Discover
                </p>
                <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                    Film catalog
                </h1>
            </div>
            <CatalogForm key={catalogUrl(filters)} filters={filters} live={!!process.env.TMDB_READ_TOKEN} />
            {catalog.source !== 'tmdb' && (
                <p className='my-3 text-[0.9rem] text-[#f1c887]'>
                    {catalog.source === 'studio'
                        ? 'Browsing the open-film studio selection.'
                        : 'TMDB is temporarily unavailable. Showing matches from the studio selection.'}
                </p>
            )}
            <div className='mb-[22px] flex items-center justify-between gap-3.5 mobile:mb-4'>
                <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight'>
                    {filters.q ? 'Search results' : 'Browse films'}
                </h2>
                <Link className='text-primary hover:underline' href='/catalog'>
                    Reset filters
                </Link>
            </div>
            {catalog.movies.length ? (
                <div className='grid grid-cols-6 gap-x-[18px] gap-y-[25px] tablet:grid-cols-3 mobile:grid-cols-2 mobile:gap-x-3 mobile:gap-y-[22px]'>
                    {catalog.movies.map((m) => (
                        <MovieCard movie={m} key={m.id} />
                    ))}
                </div>
            ) : (
                <div className='grid place-content-center justify-items-center gap-3.5 px-4 py-[65px] text-center text-muted-foreground'>
                    <h3>No films found</h3>
                    <p>Try another title, year or genre.</p>
                </div>
            )}
            <nav
                className='mt-8 flex items-center justify-center gap-[22px] text-muted-foreground'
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
