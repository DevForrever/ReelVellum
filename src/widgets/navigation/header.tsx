import { Search, UserRound } from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'
import { getSession } from '@/shared/auth/server'
import { Brand } from '@/shared/ui/brand'
import { Button } from '@/shared/ui/button'
import { NavLinks } from './nav-links'

function SignInLink() {
    return (
        <Button
            asChild
            size='sm'
            variant='outline'
            className='[&_span]:max-w-[12ch] [&_span]:overflow-hidden [&_span]:text-ellipsis'
        >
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
        <Button
            asChild
            size='sm'
            variant='outline'
            className='[&_span]:max-w-[12ch] [&_span]:overflow-hidden [&_span]:text-ellipsis'
        >
            <Link href='/profile'>
                <UserRound />
                <span>{session.user.name}</span>
            </Link>
        </Button>
    )
}

export function Header() {
    return (
        <header className='border-b border-border bg-[#121310]'>
            <div className='mx-auto w-[min(91.5%,1380px)] mobile:w-[92%] flex h-[75px] items-center gap-[clamp(24px,5vw,85px)] tablet:gap-[25px] mobile:grid mobile:h-auto mobile:min-h-[90px] mobile:grid-cols-[1fr_auto] mobile:gap-0'>
                <Brand />
                <Suspense
                    fallback={
                        <div className='flex items-center self-stretch gap-7 tablet:gap-[18px] mobile:col-span-full mobile:row-start-2 mobile:gap-[25px]' />
                    }
                >
                    <NavLinks />
                </Suspense>
                <div className='ml-auto flex items-center gap-5 tablet:gap-3 mobile:py-[11px]'>
                    <Link
                        className='flex items-center gap-2 text-sm/[1.5] text-muted-foreground mobile:p-2'
                        href='/catalog#film-search'
                        aria-label='Search films'
                    >
                        <Search size={18} />
                        <span className='tablet:hidden'>Search films</span>
                    </Link>
                    <Suspense fallback={<SignInLink />}>
                        <AccountLink />
                    </Suspense>
                </div>
            </div>
        </header>
    )
}
