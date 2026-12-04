import Image from 'next/image'
export const metadata = { title: 'Credits' }
export default function Credits() {
    return (
        <section className='page prose'>
            <h1>Credits</h1>
            <h2>Film data and artwork</h2>
            <a href='https://www.themoviedb.org'>
                <Image src='/tmdb.svg' alt='TMDB' width={118} height={16} />
            </a>
            <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
            <h2>Open films</h2>
            <p>
                The studio selection features films from Blender Studio and the Blender Foundation. The original artwork
                is presented under the licenses listed for each film.
            </p>
            <a className='text-link' href='/films/credits.txt'>
                Film credits, original sources and licenses
            </a>
        </section>
    )
}
