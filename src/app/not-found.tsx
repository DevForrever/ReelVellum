import Link from 'next/link'
export default function NotFound() {
    return (
        <section className='grid place-content-center justify-items-center gap-3.5 px-4 py-[65px] text-center text-muted-foreground'>
            <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                Film or page unavailable
            </h1>
            <Link className='text-primary hover:underline' href='/catalog'>
                Explore the catalog
            </Link>
        </section>
    )
}
