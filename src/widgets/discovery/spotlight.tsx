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
        <section
            className='relative isolate mt-[27px] flex min-h-[clamp(390px,36vw,500px)] items-end overflow-hidden rounded-[14px] border border-[#ffffff18] bg-[#252825] mobile:mt-4 mobile:min-h-[460px]'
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
            <div className='absolute inset-0 -z-1 bg-[linear-gradient(90deg,rgba(9,10,8,.9),rgba(10,10,8,.62)_33%,transparent_77%),linear-gradient(0deg,rgba(9,9,8,.62),transparent_53%)] mobile:bg-[linear-gradient(0deg,#0c0e0bf7,rgba(12,14,11,.8)_32%,rgba(12,14,11,.03)_85%)]' />
            <div className='max-w-[610px] p-[clamp(26px,4.2vw,70px)] mobile:px-[21px] mobile:pt-[23px] mobile:pb-[62px]'>
                <p className='flex items-center gap-2 text-[0.72rem] font-[650] tracking-[0.17em] text-primary uppercase'>
                    <ScanLine size={17} /> In the spotlight
                </p>
                <h1 className='my-3.5 font-display text-[clamp(4.7rem,7.8vw,8rem)] leading-[0.98] tracking-[-0.045em] mobile:text-[4.4rem]'>
                    {movie.title}
                </h1>
                <p className='text-[0.88rem] leading-[1.65] text-[#deded1]'>
                    {[
                        movie.releaseDate.slice(0, 4),
                        movie.runtime && duration(movie.runtime),
                        genres[movie.genreIds[0]]
                    ]
                        .filter(Boolean)
                        .join('   ·   ')}
                </p>
                <p className='mt-3.5 mb-[23px] max-w-[46ch] leading-[1.65] text-[#deded7] mobile:text-[0.92rem]'>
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
            <div className='absolute right-[30px] bottom-[27px] flex items-center gap-2 mobile:right-4 mobile:bottom-3.5'>
                <span className='mr-[7px] font-[monospace] text-[0.76rem] leading-[normal] font-medium text-white'>
                    {String(index + 1).padStart(2, '0')} <i className='not-italic opacity-50'>/</i>{' '}
                    {String(films.length).padStart(2, '0')}
                </span>
                <button
                    className='grid size-[33px] place-items-center rounded-[50%] border border-[#ffffff4d] bg-[#10120db3] mobile:size-8'
                    aria-label='Previous featured film'
                    onClick={() => setIndex((index + films.length - 1) % films.length)}
                >
                    <ChevronLeft className='w-4' />
                </button>
                <button
                    className='grid size-[33px] place-items-center rounded-[50%] border border-[#ffffff4d] bg-[#10120db3] mobile:size-8'
                    aria-label='Next featured film'
                    onClick={() => setIndex((index + 1) % films.length)}
                >
                    <ChevronRight className='w-4' />
                </button>
            </div>
        </section>
    )
}
