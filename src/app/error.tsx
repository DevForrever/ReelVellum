'use client'
import { Button } from '@/shared/ui/button'
export default function ErrorPage({ reset }: { reset: () => void }) {
    return (
        <section className='grid place-content-center justify-items-center gap-3.5 px-4 py-[65px] text-center text-muted-foreground'>
            <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                Temporarily unavailable
            </h1>
            <p>We couldn’t load this page. Please try again.</p>
            <Button onClick={reset}>Try again</Button>
        </section>
    )
}
