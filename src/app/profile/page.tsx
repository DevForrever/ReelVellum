import Link from 'next/link'
import { requireUser } from '@/shared/auth/server'
import { getStats } from '@/entities/library/queries'
import { SignOut } from '@/features/account/auth-form'

export const metadata = { title: 'Profile' }

export default async function Profile() {
    const user = await requireUser('/profile')
    const stats = await getStats(user.id)
    return (
        <section className='page-content'>
            <p className='section-label'>Personal profile</p>
            <h1 className='page-title'>{user.name}</h1>
            <p className='text-muted-foreground'>
                {user.email} · Member since {user.createdAt.toISOString().slice(0, 10)}
            </p>
            <div className='my-7 flex flex-wrap gap-3'>
                {Object.entries(stats).map(([section, count]) => (
                    <Link
                        className='rounded-lg border border-border bg-card px-4 py-2 grid min-w-30 gap-1 mobile:min-w-2/5 mobile:flex-1'
                        key={section}
                        href={`/library?tab=${section}`}
                    >
                        <strong className='font-display text-4xl leading-none font-normal'>{count}</strong>
                        <span className='capitalize'>{section}</span>
                    </Link>
                ))}
            </div>
            <SignOut />
        </section>
    )
}
