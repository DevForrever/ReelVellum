import { Clapperboard } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/shared/lib/cn'

export function Brand({ footer = false }: { footer?: boolean }) {
    return (
        <Link
            className={cn(
                'flex items-center gap-2.5 whitespace-nowrap font-display leading-none tracking-tighter',
                footer ? 'text-2xl' : 'text-3xl mobile:py-3'
            )}
            href='/'
            aria-label='ReelVellum home'
        >
            <span
                className={cn(
                    'grid place-items-center rounded-lg bg-primary text-primary-foreground',
                    footer ? 'size-6.5' : 'size-9'
                )}
            >
                <Clapperboard size={23} className={footer ? 'w-4' : undefined} strokeWidth={2.25} aria-hidden />
            </span>
            <span>
                Reel<span className='italic'>Vellum</span>
            </span>
        </Link>
    )
}
