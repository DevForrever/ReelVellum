import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { cache } from 'react'
import { Star } from 'lucide-react'
import { getMovie } from '@/entities/movie/queries'
import { movieIdSchema } from '@/entities/movie/filters'
import { duration, genres } from '@/entities/movie/types'
import { getSession } from '@/shared/auth/server'
import { getEntry, getReviews } from '@/entities/library/queries'
import { TrackingToggle } from '@/features/tracking/toggle'
import { JournalForm } from '@/features/tracking/journal'
const loadMovie = cache(async (id: string) => {
    const parsed = movieIdSchema.safeParse(id)
    if (!parsed.success) notFound()
    const movie = await getMovie(parsed.data)
    if (!movie) notFound()
    return movie
})
export async function generateMetadata({ params }: PageProps<'/movies/[id]'>) {
    const movie = await loadMovie((await params).id)
    return { title: movie.title, description: movie.overview }
}
export default async function Film({ params }: PageProps<'/movies/[id]'>) {
    const [movie, session] = await Promise.all([loadMovie((await params).id), getSession()])
    const [entry, reviews] = await Promise.all([
        session ? getEntry(session.user.id, movie.id) : null,
        process.env.DATABASE_URL ? getReviews(movie.id) : []
    ])
    return (
        <article className='page detail'>
            <Link className='text-link' href='/catalog'>
                Film catalog
            </Link>
            <div className='detail-top'>
                {movie.poster && (
                    <div className='detail-poster'>
                        <Image src={movie.poster} alt={movie.title + ' poster'} width={390} height={585} preload />
                    </div>
                )}
                <div>
                    <p className='eyebrow'>Film details</p>
                    <h1>{movie.title}</h1>
                    <p className='film-meta'>
                        {[
                            movie.releaseDate.slice(0, 4),
                            movie.runtime && duration(movie.runtime),
                            ...movie.genreIds.map((id) => genres[id])
                        ]
                            .filter(Boolean)
                            .join(' · ')}
                    </p>
                    {movie.director && <p className='director'>Directed by {movie.director}</p>}
                    <p className='detail-overview'>{movie.overview || 'A synopsis is not available.'}</p>
                    {movie.rating !== null && (
                        <p className='rating'>
                            <Star size={16} /> {movie.rating.toFixed(1)} / 10 · TMDB
                        </p>
                    )}
                    <div className='controls'>
                        {(['watchlist', 'favorite', 'watched'] as const).map((kind) => (
                            <TrackingToggle
                                key={kind}
                                movieId={movie.id}
                                kind={kind}
                                active={kind === 'watched' ? !!entry?.watchedAt : !!entry?.[kind]}
                                signedIn={!!session}
                            />
                        ))}
                    </div>
                </div>
            </div>
            {movie.cast.length > 0 && (
                <section>
                    <h2>Cast</h2>
                    <ul className='cast'>
                        {movie.cast.map((person, i) => (
                            <li key={person.name + person.character + i}>
                                <strong>{person.name}</strong>
                                <small>{person.character}</small>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            <section>
                <h2>Your film journal</h2>
                {session ? (
                    <JournalForm movieId={movie.id} rating={entry?.rating ?? null} review={entry?.review ?? null} />
                ) : (
                    <p>
                        <Link className='text-link' href={'/sign-in?next=/movies/' + movie.id}>
                            Sign in
                        </Link>{' '}
                        to rate this film or publish a review.
                    </p>
                )}
            </section>
            <section>
                <h2>Latest reviews</h2>
                {reviews.length ? (
                    reviews.map((r) => (
                        <blockquote key={r.userId}>
                            <strong>{r.name}</strong>{' '}
                            <small>
                                {r.date?.toISOString().slice(0, 10)} {r.rating && ' · ' + r.rating + '/5'}
                            </small>
                            <p>{r.text}</p>
                        </blockquote>
                    ))
                ) : (
                    <p className='muted'>No reviews yet.</p>
                )}
            </section>
        </article>
    )
}
