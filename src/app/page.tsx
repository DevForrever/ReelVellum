import { connection } from 'next/server'
import Link from 'next/link'
import { Compass, TrendingUp, Film } from 'lucide-react'
import { getSession } from '@/shared/auth/server'
import { getShelves } from '@/entities/movie/queries'
import { selection } from '@/entities/movie/selection'
import { MovieCard } from '@/entities/movie/card'
import { watchlistedIds } from '@/entities/library/queries'
import { Spotlight } from '@/widgets/discovery/spotlight'

const featuredFilms = selection.slice(0, 3)
const featuredIds = featuredFilms.map((movie) => movie.id)

export default async function Home() {
    await connection()
    const [discovery, session] = await Promise.all([getShelves(), getSession()])
    const watchlistIds = session ? await watchlistedIds(session.user.id, featuredIds) : []
    const shelves =
        discovery.source === 'tmdb'
            ? [
                  { title: 'Trending this week', movies: discovery.trending, Icon: TrendingUp },
                  { title: 'Popular now', movies: discovery.popular, Icon: Film }
              ]
            : [
                  { title: 'Studio selections', movies: selection, Icon: TrendingUp },
                  { title: 'Latest studio releases', movies: discovery.latestReleases, Icon: Film }
              ]

    return (
        <>
            <Spotlight films={featuredFilms} saved={watchlistIds} signedIn={!!session} />
            {discovery.source === 'unavailable' && (
                <p role='status' className='my-3 text-sm text-warning'>
                    TMDB charts are temporarily unavailable. Showing studio selections.
                </p>
            )}
            {shelves
                .filter(({ movies }) => movies.length > 0)
                .map(({ title, movies, Icon }) => (
                    <section className='mt-12 mb-15 mobile:my-8.5' key={title}>
                        <div className='mb-5.5 flex items-center justify-between gap-3.5 mobile:mb-4'>
                            <div>
                                <p className='section-label mb-1.5'>
                                    <Icon size={16} />
                                    {discovery.source === 'tmdb' ? 'TMDB charts' : 'Open cinema'}
                                </p>
                                <h2 className='section-title'>{title}</h2>
                            </div>
                            <Link
                                className='flex items-center gap-2 text-sm/normal text-primary hover:underline mobile:text-xs'
                                href='/catalog'
                            >
                                <Compass size={16} />
                                Browse catalog
                            </Link>
                        </div>
                        <div className='movie-grid'>
                            {movies.slice(0, 6).map((movie) => (
                                <MovieCard key={movie.id} movie={movie} />
                            ))}
                        </div>
                    </section>
                ))}
        </>
    )
}
