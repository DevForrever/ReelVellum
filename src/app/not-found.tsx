import Link from 'next/link'
export default function NotFound() {
    return (
        <section className='empty'>
            <h1>Film or page unavailable</h1>
            <Link className='text-link' href='/catalog'>
                Explore the catalog
            </Link>
        </section>
    )
}
