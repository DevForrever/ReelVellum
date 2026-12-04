import { Search, UserRound } from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'
import { getSession } from '@/shared/auth/server'
import { Brand } from '@/shared/ui/brand'
import { Button } from '@/shared/ui/button'
import { NavLinks } from './nav-links'

function SignInLink() {
    return (
        <Button asChild size='sm' variant='outline' className='nav-account'>
            <Link href='/sign-in'>
                <UserRound />
                Sign in
            </Link>
        </Button>
    )
}

async function AccountLink() {
    const session = await getSession()
    if (!session) return <SignInLink />
    return (
        <Button asChild size='sm' variant='outline' className='nav-account'>
            <Link href='/profile'>
                <UserRound />
                <span>{session.user.name}</span>
            </Link>
        </Button>
    )
}

export function Header() {
    return (
        <header className='header'>
            <div className='frame header-inner'>
                <Brand />
                <Suspense fallback={<div className='main-nav' />}>
                    <NavLinks />
                </Suspense>
                <div className='header-actions'>
                    <Link className='header-search' href='/catalog#film-search' aria-label='Search films'>
                        <Search size={18} />
                        <span>Search films</span>
                    </Link>
                    <Suspense fallback={<SignInLink />}>
                        <AccountLink />
                    </Suspense>
                </div>
            </div>
        </header>
    )
}
