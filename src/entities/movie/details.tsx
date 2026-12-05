import { Star } from 'lucide-react'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { duration, genres, type Movie } from './types'

export function MovieFacts({ movie, genreIds = movie.genreIds }: { movie: Movie; genreIds?: number[] }) {
    const year = movie.releaseDate.slice(0, 4)
    const runtime = movie.runtime ? duration(movie.runtime) : null
    const genreNames = genreIds.map((id) => genres[id])
    const facts = [year, runtime, ...genreNames].filter(Boolean).join(' · ')

    return <p className='text-sm leading-relaxed text-foreground/90'>{facts}</p>
}

export function MovieDetails({ movie, children }: { movie: Movie; children: ReactNode }) {
    return (
        <div className='mt-6 mb-10 flex items-center gap-[clamp(22px,4vw,65px)] mobile:block'>
            {movie.poster && (
                <div className='flex-[0_0_min(28%,285px)] mobile:mb-5 mobile:max-w-36'>
                    <Image
                        className='w-full rounded-lg'
                        src={movie.poster}
                        alt={movie.title + ' poster'}
                        width={390}
                        height={585}
                        preload
                    />
                </div>
            )}
            <div>
                <p className='section-label'>Film details</p>
                <h1 className='page-title'>{movie.title}</h1>
                <MovieFacts movie={movie} />
                {movie.director && <p className='my-2 text-muted-foreground'>Directed by {movie.director}</p>}
                <p className='mt-3.5 mb-6 max-w-[67ch] leading-relaxed text-foreground/90'>
                    {movie.overview || 'A synopsis is not available.'}
                </p>
                {movie.rating !== null && (
                    <p className='my-4 flex items-center gap-2 text-primary'>
                        <Star size={16} /> {movie.rating.toFixed(1)} / 10 · TMDB
                    </p>
                )}
                {children}
            </div>
        </div>
    )
}
