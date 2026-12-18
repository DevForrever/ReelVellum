import { Film, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { genres, type MovieSummary } from './types'

export function MovieGrid({ movies }: { movies: MovieSummary[] }) {
    return (
        <div className='movie-grid'>
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )
}

export function MovieCard({ movie }: { movie: MovieSummary }) {
    const genre = genres[movie.genreIds[0]]
    const score = movie.rating?.toFixed(1)
    return (
        <article className='min-w-0'>
            <Link href={'/movies/' + movie.id} className='group block'>
                <div className='relative aspect-2/3 overflow-hidden rounded-lg border border-white/10 bg-card'>
                    {movie.poster ? (
                        <Image
                            className='object-cover transition-transform duration-200 ease-out group-hover:scale-102.5'
                            src={movie.poster}
                            alt=''
                            fill
                            sizes='(max-width: 520px) 45vw, (max-width: 800px) 29vw, (max-width: 1150px) 20vw, 215px'
                        />
                    ) : (
                        <span className='grid h-full place-content-center justify-items-center gap-3.5 text-center text-muted-foreground'>
                            <Film size={30} />
                            <span>Poster unavailable</span>
                        </span>
                    )}
                    {score && (
                        <span
                            className='absolute bottom-2 left-2 flex items-center gap-1 rounded bg-background/90 px-1.5 py-1 text-xs'
                            aria-label={`TMDB score ${score} out of 10`}
                        >
                            <Star className='text-primary' size={12} fill='currentColor' />
                            {score}
                        </span>
                    )}
                </div>
                <h3 className='mt-2.5 mb-1 text-base/snug font-semibold'>{movie.title}</h3>
                <p className='text-xs text-muted-foreground'>
                    {[movie.releaseDate.slice(0, 4), genre].filter(Boolean).join(' · ')}
                </p>
            </Link>
        </article>
    )
}
