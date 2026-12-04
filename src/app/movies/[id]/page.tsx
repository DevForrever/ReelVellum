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
        <article className='min-h-[55vh] py-[45px] mobile:py-7'>
            <Link className='text-primary hover:underline' href='/catalog'>
                Film catalog
            </Link>
            <div className='mt-[25px] mb-10 flex items-center gap-[clamp(22px,4vw,65px)] mobile:block'>
                {movie.poster && (
                    <div className='flex-[0_0_min(28%,285px)] mobile:mb-5 mobile:max-w-[145px]'>
                        <Image
                            className='w-full rounded-[9px]'
                            src={movie.poster}
                            alt={movie.title + ' poster'}
                            width={390}
                            height={585}
                            preload
                        />
                    </div>
                )}
                <div>
                    <p className='flex items-center gap-2 text-[0.72rem] font-[650] tracking-[0.17em] text-primary uppercase'>
                        Film details
                    </p>
                    <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                        {movie.title}
                    </h1>
                    <p className='text-[0.88rem] leading-[1.65] text-[#deded1]'>
                        {[
                            movie.releaseDate.slice(0, 4),
                            movie.runtime && duration(movie.runtime),
                            ...movie.genreIds.map((id) => genres[id])
                        ]
                            .filter(Boolean)
                            .join(' · ')}
                    </p>
                    {movie.director && <p className='my-[7px] text-muted-foreground'>Directed by {movie.director}</p>}
                    <p className='mt-3.5 mb-[23px] max-w-[67ch] leading-[1.65] text-[#deded7]'>
                        {movie.overview || 'A synopsis is not available.'}
                    </p>
                    {movie.rating !== null && (
                        <p className='my-[15px] flex items-center gap-2 text-primary'>
                            <Star size={16} /> {movie.rating.toFixed(1)} / 10 · TMDB
                        </p>
                    )}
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
                </div>
            </div>
            {movie.cast.length > 0 && (
                <section className='my-6 border-t border-border pt-[25px]'>
                    <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight mb-[15px]'>
                        Cast
                    </h2>
                    <ul className='flex flex-wrap gap-3'>
                        {movie.cast.map((person, i) => (
                            <li
                                className='rounded-[7px] border border-border bg-card px-[15px] py-[9px] grid gap-1'
                                key={person.name + person.character + i}
                            >
                                <strong>{person.name}</strong>
                                <small className='text-[0.8rem] text-muted-foreground'>{person.character}</small>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            <section className='my-6 border-t border-border pt-[25px]'>
                <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight mb-[15px]'>
                    Your film journal
                </h2>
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
            <section className='my-6 border-t border-border pt-[25px]'>
                <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight mb-[15px]'>
                    Latest reviews
                </h2>
                {reviews.length ? (
                    reviews.map((r) => (
                        <blockquote
                            className='my-[17px] rounded-md bg-card p-4 [&_p]:wrap-anywhere [&_p]:whitespace-pre-wrap'
                            key={r.userId}
                        >
                            <strong>{r.name}</strong>{' '}
                            <small className='text-[0.8rem] text-muted-foreground'>
                                {r.date?.toISOString().slice(0, 10)} {r.rating && ' · ' + r.rating + '/5'}
                            </small>
                            <p>{r.text}</p>
                        </blockquote>
                    ))
                ) : (
                    <p className='text-muted-foreground'>No reviews yet.</p>
                )}
            </section>
        </article>
    )
}
