import Link from 'next/link'
import { Bookmark } from 'lucide-react'
import { requireUser } from '@/shared/auth/server'
import { librarySection, librarySections } from '@/entities/library/model'
import { getLibrary } from '@/entities/library/queries'
import { MovieCard } from '@/entities/movie/card'

export const metadata = { title: 'My library' }

export default async function Library({ searchParams }: PageProps<'/library'>) {
    const section = librarySection((await searchParams).tab)
    const user = await requireUser(`/library?tab=${section}`)
    const library = await getLibrary(user.id, section)
    return (
        <section className='page-content'>
            <h1 className='page-title'>My library</h1>
            <nav className='mt-5.5 mb-8 flex flex-wrap gap-3 mobile:gap-1.5' aria-label='Library sections'>
                {librarySections.map((tab) => (
                    <Link
                        className='rounded-lg border border-border bg-card px-4 py-2 capitalize aria-[current]:border-primary aria-[current]:text-primary mobile:px-2.5 mobile:py-2'
                        key={tab}
                        href={`/library?tab=${tab}`}
                        aria-current={tab === section ? 'page' : undefined}
                    >
                        {tab}
                    </Link>
                ))}
            </nav>
            {library.length ? (
                <div className='movie-grid'>
                    {library.map(({ movie, entry }) => (
                        <div key={movie.id}>
                            <MovieCard movie={movie} />
                            {section === 'watched' && entry.watchedAt && (
                                <small className='text-xs text-muted-foreground'>
                                    Watched {entry.watchedAt.toISOString().slice(0, 10)}
                                </small>
                            )}
                            {entry.rating && (
                                <p className='my-1 text-xs text-primary'>Your rating · {entry.rating}/5</p>
                            )}
                            {section === 'reviews' && (
                                <p className='my-2 wrap-anywhere whitespace-pre-wrap'>{entry.review}</p>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className='empty-state'>
                    <Bookmark />
                    <h2 className='section-title'>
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
