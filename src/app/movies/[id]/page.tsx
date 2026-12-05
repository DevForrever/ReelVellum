import { notFound } from 'next/navigation'
import Link from 'next/link'
import { cache } from 'react'
import { getMovie } from '@/entities/movie/queries'
import { movieIdSchema } from '@/entities/movie/filters'
import { MovieDetails } from '@/entities/movie/details'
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
        getReviews(movie.id)
    ])

    return (
        <article className='page-content'>
            <Link className='text-primary hover:underline' href='/catalog'>
                Film catalog
            </Link>
            <MovieDetails movie={movie}>
                <div className='flex flex-wrap items-center gap-2.5'>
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
            </MovieDetails>
            {movie.cast.length > 0 && (
                <section className='my-6 border-t border-border pt-6'>
                    <h2 className='section-title mb-4'>Cast</h2>
                    <ul className='flex flex-wrap gap-3'>
                        {movie.cast.map((person, i) => (
                            <li
                                className='rounded-lg border border-border bg-card px-4 py-2 grid gap-1'
                                key={person.name + person.character + i}
                            >
                                <strong>{person.name}</strong>
                                <small className='text-xs text-muted-foreground'>{person.character}</small>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            <section className='my-6 border-t border-border pt-6'>
                <h2 className='section-title mb-4'>Your film journal</h2>
                {session ? (
                    <JournalForm movieId={movie.id} rating={entry?.rating ?? null} review={entry?.review ?? null} />
                ) : (
                    <p>
                        <Link className='text-primary hover:underline' href={'/sign-in?next=/movies/' + movie.id}>
                            Sign in
                        </Link>{' '}
                        to rate this film or publish a review.
                    </p>
                )}
            </section>
            <section className='my-6 border-t border-border pt-6'>
                <h2 className='section-title mb-4'>Latest reviews</h2>
                {reviews.length ? (
                    reviews.map((review) => (
                        <blockquote className='my-4 rounded-md bg-card p-4' key={review.userId}>
                            <strong>{review.name}</strong>{' '}
                            <small className='text-xs text-muted-foreground'>
                                {review.date?.toISOString().slice(0, 10)}{' '}
                                {review.rating && ' · ' + review.rating + '/5'}
                            </small>
                            <p className='wrap-anywhere whitespace-pre-wrap'>{review.text}</p>
                        </blockquote>
                    ))
                ) : (
                    <p className='text-muted-foreground'>No reviews yet.</p>
                )}
            </section>
        </article>
    )
}
