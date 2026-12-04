import { Film, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { genres, type MovieSummary } from './types'

export function MovieCard({ movie, action }: { movie: MovieSummary; action?: ReactNode }) {
    const genre = genres[movie.genreIds[0]]
    return (
        <article className='movie-card'>
            <Link href={'/movies/' + movie.id} className='movie-link'>
                <div className='poster'>
                    {movie.poster ? (
                        <Image
                            src={movie.poster}
                            alt=''
                            fill
                            sizes='(max-width: 520px) 45vw, (max-width: 800px) 29vw, (max-width: 1150px) 20vw, 215px'
                        />
                    ) : (
                        <span className='poster-empty'>
                            <Film size={30} />
                            <span>Poster unavailable</span>
                        </span>
                    )}
                    {movie.rating !== null && (
                        <span
                            className='poster-score'
                            aria-label={'TMDB score ' + movie.rating.toFixed(1) + ' out of 10'}
                        >
                            <Star size={12} fill='currentColor' />
                            {movie.rating.toFixed(1)}
                        </span>
                    )}
                </div>
                <h3>{movie.title}</h3>
                <p className='card-meta'>{[movie.releaseDate.slice(0, 4), genre].filter(Boolean).join(' · ')}</p>
            </Link>
            {action && <div className='card-action'>{action}</div>}
        </article>
    )
}
