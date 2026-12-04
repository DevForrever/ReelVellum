import { Clapperboard } from 'lucide-react'
import Link from 'next/link'

export function Brand({ footer = false }: { footer?: boolean }) {
    return (
        <Link
            className={
                footer
                    ? 'flex items-center gap-2.5 whitespace-nowrap font-display text-2xl leading-none tracking-[-0.04em]'
                    : 'flex items-center gap-2.5 whitespace-nowrap font-display text-[2.05rem] leading-none tracking-[-0.04em] mobile:text-[1.8rem] mobile:py-[11px]'
            }
            href='/'
            aria-label='ReelVellum home'
        >
            <span
                className={
                    footer
                        ? 'grid size-[26px] place-items-center rounded-[9px] bg-primary text-[#1b1914]'
                        : 'grid size-[35px] place-items-center rounded-[9px] bg-primary text-[#1b1914]'
                }
            >
                <Clapperboard size={23} className={footer ? 'w-[17px]' : undefined} strokeWidth={2.25} aria-hidden />
            </span>
            <span>
                Reel<span className='italic'>Vellum</span>
            </span>
        </Link>
    )
}
