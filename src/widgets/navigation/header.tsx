import { Search, UserRound } from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'
import { getSession } from '@/shared/auth/server'
import { Brand } from '@/shared/ui/brand'
import { Button } from '@/shared/ui/button'
import { NavLinks } from './nav-links'

function AccountButton({ name }: { name?: string }) {
    return (
        <Button asChild size='sm' variant='outline'>
            <Link href={name === undefined ? '/sign-in' : '/profile'}>
                <UserRound />
                {name === undefined ? 'Sign in' : <span className='max-w-[12ch] truncate'>{name}</span>}
            </Link>
        </Button>
    )
}

async function AccountLink() {
    const session = await getSession()
    return <AccountButton name={session?.user.name} />
}

export function Header() {
    return (
        <header className='border-b border-border bg-background'>
            <div className='site-container flex h-19 items-center gap-[clamp(24px,5vw,85px)] tablet:gap-6 mobile:grid mobile:h-auto mobile:min-h-22.5 mobile:grid-cols-[1fr_auto] mobile:gap-0'>
                <Brand />
                <Suspense
                    fallback={
                        <div className='flex items-center self-stretch gap-7 tablet:gap-4.5 mobile:col-span-full mobile:row-start-2 mobile:gap-6' />
                    }
                >
                    <NavLinks />
                </Suspense>
                <div className='ml-auto flex items-center gap-5 tablet:gap-3 mobile:py-3'>
                    <Link
                        className='flex items-center gap-2 text-sm/normal text-muted-foreground mobile:p-2'
                        href='/catalog#film-search'
                        aria-label='Search films'
                    >
                        <Search size={18} />
                        <span className='tablet:hidden'>Search films</span>
                    </Link>
                    <Suspense fallback={<AccountButton />}>
                        <AccountLink />
                    </Suspense>
                </div>
            </div>
        </header>
    )
}
