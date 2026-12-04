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
        <section className='page'>
            <h1>My library</h1>
            <nav className='tabs' aria-label='Library sections'>
                {librarySections.map((s) => (
                    <Link key={s} href={'/library?tab=' + s} aria-current={s === section ? 'page' : undefined}>
                        {s}
                    </Link>
                ))}
            </nav>
            {rows.length ? (
                <div className='poster-grid'>
                    {rows.map(({ movie, entry }) => (
                        <div key={movie.id}>
                            <MovieCard movie={movie} />
                            {section === 'watched' && entry.watchedAt && (
                                <small>Watched {entry.watchedAt.toISOString().slice(0, 10)}</small>
                            )}
                            {entry.rating && <p className='personal-score'>Your rating · {entry.rating}/5</p>}
                            {section === 'reviews' && <p className='review-excerpt'>{entry.review}</p>}
                        </div>
                    ))}
                </div>
            ) : (
                <div className='empty'>
                    <Bookmark />
                    <h2>{section === 'watched' ? 'No watched films yet' : 'No films here yet'}</h2>
                    <p>Open a film to add it to your library or write a review.</p>
                    <Link className='text-link' href='/catalog'>
                        Explore films
                    </Link>
                </div>
            )}
        </section>
    )
}
