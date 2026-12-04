import { Clapperboard } from 'lucide-react'
import Link from 'next/link'

export function Brand() {
    return (
        <Link className='brand' href='/' aria-label='ReelVellum home'>
            <span className='brand-mark'>
                <Clapperboard size={23} strokeWidth={2.25} aria-hidden />
            </span>
            <span>
                Reel<span className='brand-italic'>Vellum</span>
            </span>
        </Link>
    )
}
