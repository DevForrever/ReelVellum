import { connection } from 'next/server'
import Link from 'next/link'
import { Compass, TrendingUp, Film } from 'lucide-react'
import { getSession } from '@/shared/auth/server'
import { getShelves } from '@/entities/movie/queries'
import { selection } from '@/entities/movie/selection'
import { MovieCard } from '@/entities/movie/card'
import { watchlistedIds } from '@/entities/library/queries'
import { Spotlight } from '@/widgets/discovery/spotlight'
export default async function Home() {
    await connection()
    const [shelves, session] = await Promise.all([getShelves(), getSession()])
    const featured = selection.slice(0, 3)
    const saved = session
        ? await watchlistedIds(
              session.user.id,
              featured.map((m) => m.id)
          )
        : []
    const live = shelves.source === 'tmdb'
    return (
        <>
            <Spotlight films={featured} saved={saved} signedIn={!!session} />
            {shelves.source === 'unavailable' && (
                <p role='status' className='notice'>
                    TMDB charts are temporarily unavailable. Showing studio selections.
                </p>
            )}
            {[shelves.first, shelves.second].map(
                (shelf, i) =>
                    shelf.length > 0 && (
                        <section className='shelf' key={i}>
                            <div className='section-head'>
                                <div>
                                    <p className='eyebrow'>
                                        {i === 0 ? <TrendingUp size={16} /> : <Film size={16} />}{' '}
                                        {live ? 'TMDB charts' : 'Open cinema'}
                                    </p>
                                    <h2>
                                        {live
                                            ? i === 0
                                                ? 'Trending this week'
                                                : 'Popular now'
                                            : i === 0
                                              ? 'Studio selections'
                                              : 'Latest studio releases'}
                                    </h2>
                                </div>
                                <Link className='browse' href='/catalog'>
                                    <Compass size={16} />
                                    Browse catalog
                                </Link>
                            </div>
                            <div className='poster-grid'>
                                {shelf.slice(0, 6).map((m) => (
                                    <MovieCard key={m.id} movie={m} />
                                ))}
                            </div>
                        </section>
                    )
            )}
        </>
    )
}
