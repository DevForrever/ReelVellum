'use client'
import { Button } from '@/shared/ui/button'
export default function ErrorPage({ reset }: { reset: () => void }) {
    return (
        <section className='empty'>
            <h1>Temporarily unavailable</h1>
            <p>We couldn’t load this page. Please try again.</p>
            <Button onClick={reset}>Try again</Button>
        </section>
    )
}
