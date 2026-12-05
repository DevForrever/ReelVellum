import Link from 'next/link'
export default function NotFound() {
    return (
        <section className='empty-state'>
            <h1 className='page-title'>Film or page unavailable</h1>
            <Link className='text-primary hover:underline' href='/catalog'>
                Explore the catalog
            </Link>
        </section>
    )
}
