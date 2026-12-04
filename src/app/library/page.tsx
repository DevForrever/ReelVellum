import Link from 'next/link'
import { Bookmark } from 'lucide-react'
import { requireUser } from '@/shared/auth/server'
import { librarySection, librarySections } from '@/entities/library/model'
import { getLibrary } from '@/entities/library/queries'
import { MovieCard } from '@/entities/movie/card'
export const metadata = { title: 'My library' }
export default async function Library({ searchParams }: PageProps<'/library'>) {
    const section = librarySection((await searchParams).tab)
    const user = await requireUser('/library?tab=' + section)
    const rows = await getLibrary(user.id, section)
    return (
        <section className='min-h-[55vh] py-[45px] mobile:py-7'>
            <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                My library
            </h1>
            <nav className='mt-[22px] mb-8 flex flex-wrap gap-3 mobile:gap-1.5' aria-label='Library sections'>
                {librarySections.map((s) => (
                    <Link
                        className='rounded-[7px] border border-border bg-card px-[15px] py-[9px] capitalize aria-[current]:border-primary aria-[current]:text-primary mobile:px-2.5 mobile:py-[7px]'
                        key={s}
                        href={'/library?tab=' + s}
                        aria-current={s === section ? 'page' : undefined}
                    >
                        {s}
                    </Link>
                ))}
            </nav>
            {rows.length ? (
                <div className='grid grid-cols-6 gap-x-[18px] gap-y-[25px] tablet:grid-cols-3 mobile:grid-cols-2 mobile:gap-x-3 mobile:gap-y-[22px]'>
                    {rows.map(({ movie, entry }) => (
                        <div key={movie.id}>
                            <MovieCard movie={movie} />
                            {section === 'watched' && entry.watchedAt && (
                                <small className='text-[0.8rem] text-muted-foreground'>
                                    Watched {entry.watchedAt.toISOString().slice(0, 10)}
                                </small>
                            )}
                            {entry.rating && (
                                <p className='my-[5px] text-[0.8rem] text-primary'>Your rating · {entry.rating}/5</p>
                            )}
                            {section === 'reviews' && (
                                <p className='my-2 wrap-anywhere whitespace-pre-wrap'>{entry.review}</p>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className='grid place-content-center justify-items-center gap-3.5 px-4 py-[65px] text-center text-muted-foreground'>
                    <Bookmark />
                    <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight'>
                        {section === 'watched' ? 'No watched films yet' : 'No films here yet'}
                    </h2>
                    <p>Open a film to add it to your library or write a review.</p>
                    <Link className='text-primary hover:underline' href='/catalog'>
                        Explore films
                    </Link>
                </div>
            )}
        </section>
    )
}
