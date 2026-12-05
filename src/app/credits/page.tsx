import Image from 'next/image'
export const metadata = { title: 'Credits' }
export default function Credits() {
    return (
        <section className='page-content'>
            <h1 className='page-title'>Credits</h1>
            <h2 className='section-title mt-6 mb-4 border-t border-border pt-6'>Film data and artwork</h2>
            <a href='https://www.themoviedb.org'>
                <Image src='/tmdb.svg' alt='TMDB' width={118} height={16} />
            </a>
            <p className='my-4 max-w-[65ch]'>
                This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
            <h2 className='section-title mt-6 mb-4 border-t border-border pt-6'>Open films</h2>
            <p className='my-4 max-w-[65ch]'>
                The studio selection features films from Blender Studio and the Blender Foundation. The original artwork
                is presented under the licenses listed for each film.
            </p>
            <a className='text-primary hover:underline' href='/films/credits.txt'>
                Film credits, original sources and licenses
            </a>
        </section>
    )
}
