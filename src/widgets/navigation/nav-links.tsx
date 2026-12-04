'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const items = [
    ['/', 'Discover'],
    ['/catalog', 'Catalog'],
    ['/library', 'My library']
] as const

export function NavLinks() {
    const path = usePathname()
    return (
        <nav
            className='flex items-center self-stretch gap-7 tablet:gap-[18px] mobile:col-span-full mobile:row-start-2 mobile:gap-[25px]'
            aria-label='Main navigation'
        >
            {items.map(([url, label]) => (
                <Link
                    className='relative grid items-center text-[0.92rem] text-muted-foreground aria-[current]:text-foreground aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:bottom-0 aria-[current]:after:h-0.5 aria-[current]:after:bg-primary mobile:pt-[3px] mobile:pb-2.5'
                    key={url}
                    href={url}
                    aria-current={path === url ? 'page' : undefined}
                >
                    {label}
                </Link>
            ))}
        </nav>
    )
}
