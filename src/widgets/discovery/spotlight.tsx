'use client'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clapperboard, ScanLine } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { duration, genres, type Movie } from '@/entities/movie/types'
import { TrackingToggle } from '@/features/tracking/toggle'
import { Button } from '@/shared/ui/button'
export function Spotlight({ films, signedIn, saved }: { films: Movie[]; signedIn: boolean; saved: number[] }) {
    const [index, setIndex] = useState(0)
    const movie = films[index]
    return (
        <section className='spotlight' aria-label='Featured films'>
            {movie.backdrop && (
                <Image
                    key={movie.id}
                    src={movie.backdrop}
                    alt=''
                    fill
                    preload={index === 0}
                    sizes='(min-width: 1500px) 1380px, 96vw'
                    className='hero-image'
                />
            )}
            <div className='hero-shade' />
            <div className='hero-content'>
                <p className='eyebrow'>
                    <ScanLine size={17} /> In the spotlight
                </p>
                <h1>{movie.title}</h1>
                <p className='film-meta'>
                    {[
                        movie.releaseDate.slice(0, 4),
                        movie.runtime && duration(movie.runtime),
                        genres[movie.genreIds[0]]
                    ]
                        .filter(Boolean)
                        .join('   ·   ')}
                </p>
                <p className='synopsis'>{movie.overview}</p>
                <div className='controls'>
                    <Button asChild>
                        <Link href={'/movies/' + movie.id}>
                            <Clapperboard />
                            View film
                        </Link>
                    </Button>
                    <TrackingToggle
                        movieId={movie.id}
                        kind='watchlist'
                        active={saved.includes(movie.id)}
                        signedIn={signedIn}
                        hero
                    />
                </div>
            </div>
            <div className='slide-controls'>
                <span>
                    {String(index + 1).padStart(2, '0')} <i>/</i> {String(films.length).padStart(2, '0')}
                </span>
                <button
                    aria-label='Previous featured film'
                    onClick={() => setIndex((index + films.length - 1) % films.length)}
                >
                    <ChevronLeft />
                </button>
                <button aria-label='Next featured film' onClick={() => setIndex((index + 1) % films.length)}>
                    <ChevronRight />
                </button>
            </div>
        </section>
    )
}
