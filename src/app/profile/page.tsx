import Link from 'next/link'
import { requireUser } from '@/shared/auth/server'
import { getStats } from '@/entities/library/queries'
import { SignOut } from '@/features/account/auth-form'

export const metadata = { title: 'Profile' }

export default async function Profile() {
    const user = await requireUser('/profile'),
        stats = await getStats(user.id)
    return (
        <section className='min-h-[55vh] py-[45px] mobile:py-7'>
            <p className='flex items-center gap-2 text-[0.72rem] font-[650] tracking-[0.17em] text-primary uppercase'>
                Personal profile
            </p>
            <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                {user.name}
            </h1>
            <p className='text-muted-foreground'>
                {user.email} · Member since {user.createdAt.toISOString().slice(0, 10)}
            </p>
            <div className='my-7 flex flex-wrap gap-3'>
                {Object.entries(stats).map(([key, value]) => (
                    <Link
                        className='rounded-[7px] border border-border bg-card px-[15px] py-[9px] grid min-w-[118px] gap-[5px] mobile:min-w-2/5 mobile:flex-1'
                        key={key}
                        href={'/library?tab=' + key}
                    >
                        <strong className='font-display text-[2.7rem] leading-[normal] font-normal'>{value}</strong>
                        <span className='capitalize'>{key}</span>
                    </Link>
                ))}
            </div>
            <SignOut />
        </section>
    )
}
