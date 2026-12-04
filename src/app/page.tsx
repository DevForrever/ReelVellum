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
                <p role='status' className='my-3 text-[0.9rem] text-[#f1c887]'>
                    TMDB charts are temporarily unavailable. Showing studio selections.
                </p>
            )}
            {[shelves.first, shelves.second].map(
                (shelf, i) =>
                    shelf.length > 0 && (
                        <section className='mt-12 mb-[60px] mobile:my-[34px]' key={i}>
                            <div className='mb-[22px] flex items-center justify-between gap-3.5 mobile:mb-4'>
                                <div>
                                    <p className='flex items-center gap-2 text-[0.72rem] font-[650] tracking-[0.17em] text-primary uppercase mb-1.5'>
                                        {i === 0 ? <TrendingUp size={16} /> : <Film size={16} />}{' '}
                                        {live ? 'TMDB charts' : 'Open cinema'}
                                    </p>
                                    <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight'>
                                        {live
                                            ? i === 0
                                                ? 'Trending this week'
                                                : 'Popular now'
                                            : i === 0
                                              ? 'Studio selections'
                                              : 'Latest studio releases'}
                                    </h2>
                                </div>
                                <Link
                                    className='flex items-center gap-2 text-sm/[1.5] text-primary hover:underline mobile:text-[0.8rem]'
                                    href='/catalog'
                                >
                                    <Compass size={16} />
                                    Browse catalog
                                </Link>
                            </div>
                            <div className='grid grid-cols-6 gap-x-[18px] gap-y-[25px] tablet:grid-cols-3 mobile:grid-cols-2 mobile:gap-x-3 mobile:gap-y-[22px]'>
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
