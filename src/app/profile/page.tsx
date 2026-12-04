import Link from 'next/link'
import { requireUser } from '@/shared/auth/server'
import { getStats } from '@/entities/library/queries'
import { SignOut } from '@/features/account/auth-form'
export const metadata = { title: 'Profile' }
export default async function Profile() {
    const user = await requireUser('/profile'),
        stats = await getStats(user.id)
    return (
        <section className='page'>
            <p className='eyebrow'>Personal profile</p>
            <h1>{user.name}</h1>
            <p className='muted'>
                {user.email} · Member since {user.createdAt.toISOString().slice(0, 10)}
            </p>
            <div className='stats'>
                {Object.entries(stats).map(([key, value]) => (
                    <Link key={key} href={'/library?tab=' + key}>
                        <strong>{value}</strong>
                        <span>{key}</span>
                    </Link>
                ))}
            </div>
            <SignOut />
        </section>
    )
}
