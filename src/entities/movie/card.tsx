import { Film, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { genres, type MovieSummary } from './types'

export function MovieCard({ movie, action }: { movie: MovieSummary; action?: ReactNode }) {
    const genre = genres[movie.genreIds[0]]
    return (
        <article className='relative min-w-0'>
            <Link href={'/movies/' + movie.id} className='group block'>
                <div className='relative aspect-2/3 overflow-hidden rounded-[9px] border border-[#ffffff16] bg-card'>
                    {movie.poster ? (
                        <Image
                            className='object-cover transition-transform duration-[220ms] ease-[ease] group-hover:[transform:scale(1.025)]'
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
                    {movie.rating !== null && (
                        <span
                            className='absolute bottom-2 left-2 flex items-center gap-1 rounded-[5px] bg-[#151611ec] px-1.5 py-[3px] text-[0.74rem]'
                            aria-label={'TMDB score ' + movie.rating.toFixed(1) + ' out of 10'}
                        >
                            <Star className='text-primary' size={12} fill='currentColor' />
                            {movie.rating.toFixed(1)}
                        </span>
                    )}
                </div>
                <h3 className='mt-2.5 mb-1 text-base/[1.35] font-[570]'>{movie.title}</h3>
                <p className='text-[0.8rem] text-muted-foreground'>
                    {[movie.releaseDate.slice(0, 4), genre].filter(Boolean).join(' · ')}
                </p>
            </Link>
            {action && <div className='absolute top-2 right-2'>{action}</div>}
        </article>
    )
}
