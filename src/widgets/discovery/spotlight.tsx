'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Clapperboard, ScanLine } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { Movie } from '@/entities/movie/types'
import { MovieFacts } from '@/entities/movie/details'
import { TrackingToggle } from '@/features/tracking/toggle'
import { Button } from '@/shared/ui/button'

export function Spotlight({ films, signedIn, saved }: { films: Movie[]; signedIn: boolean; saved: number[] }) {
    const [index, setIndex] = useState(0)
    const movie = films[index]
    return (
        <section
            className='relative isolate mt-7 flex min-h-[clamp(390px,36vw,500px)] items-end overflow-hidden rounded-2xl border border-white/10 bg-muted mobile:mt-4 mobile:min-h-115'
            aria-label='Featured films'
        >
            {movie.backdrop && (
                <Image
                    key={movie.id}
                    src={movie.backdrop}
                    alt=''
                    fill
                    preload={index === 0}
                    sizes='(min-width: 1500px) 1380px, 96vw'
                    className='-z-3 object-cover object-[center_48%] mobile:object-[65%_center]'
                />
            )}
            <div className='spotlight-overlay absolute inset-0 -z-1' />
            <div className='max-w-152 p-[clamp(26px,4.2vw,70px)] mobile:px-5 mobile:pt-6 mobile:pb-16'>
                <p className='section-label'>
                    <ScanLine size={17} /> In the spotlight
                </p>
                <h1 className='my-3.5 font-display text-[clamp(4.7rem,7.8vw,8rem)] leading-none tracking-tighter mobile:text-7xl'>
                    {movie.title}
                </h1>
                <MovieFacts movie={movie} genreIds={movie.genreIds.slice(0, 1)} />
                <p className='mt-3.5 mb-6 max-w-[46ch] leading-relaxed text-foreground/90 mobile:text-sm'>
                    {movie.overview}
                </p>
                <div className='flex flex-wrap items-center gap-2.5'>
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
            <div className='absolute right-7.5 bottom-7 flex items-center gap-2 mobile:right-4 mobile:bottom-3.5'>
                <span className='mr-2 font-mono text-xs leading-none font-medium text-white'>
                    {String(index + 1).padStart(2, '0')} <i className='not-italic opacity-50'>/</i>{' '}
                    {String(films.length).padStart(2, '0')}
                </span>
                <button
                    className='grid size-8 place-items-center rounded-full border border-white/30 bg-background/70'
                    aria-label='Previous featured film'
                    onClick={() => setIndex((index + films.length - 1) % films.length)}
                >
                    <ChevronLeft className='w-4' />
                </button>
                <button
                    className='grid size-8 place-items-center rounded-full border border-white/30 bg-background/70'
                    aria-label='Next featured film'
                    onClick={() => setIndex((index + 1) % films.length)}
                >
                    <ChevronRight className='w-4' />
                </button>
            </div>
        </section>
    )
}
