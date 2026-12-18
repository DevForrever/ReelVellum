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
        <nav className='main-nav' aria-label='Main navigation'>
            {items.map(([url, label]) => (
                <Link
                    className='grid items-center border-b-2 border-transparent text-sm text-muted-foreground aria-[current]:border-primary aria-[current]:text-foreground mobile:pt-1 mobile:pb-2.5'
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
