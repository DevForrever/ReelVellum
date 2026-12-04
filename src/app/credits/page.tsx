import Image from 'next/image'
export const metadata = { title: 'Credits' }
export default function Credits() {
    return (
        <section className='min-h-[55vh] py-[45px] mobile:py-7'>
            <h1 className='mt-[5px] mb-[19px] font-display text-[clamp(3.2rem,5.6vw,6rem)] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                Credits
            </h1>
            <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight mt-6 mb-[15px] border-t border-border pt-[25px]'>
                Film data and artwork
            </h2>
            <a href='https://www.themoviedb.org'>
                <Image src='/tmdb.svg' alt='TMDB' width={118} height={16} />
            </a>
            <p className='my-[17px] max-w-[65ch]'>
                This product uses the TMDB API but is not endorsed or certified by TMDB.
            </p>
            <h2 className='font-display text-[clamp(2rem,3vw,3rem)] leading-[1.12] tracking-tight mt-6 mb-[15px] border-t border-border pt-[25px]'>
                Open films
            </h2>
            <p className='my-[17px] max-w-[65ch]'>
                The studio selection features films from Blender Studio and the Blender Foundation. The original artwork
                is presented under the licenses listed for each film.
            </p>
            <a className='text-primary hover:underline' href='/films/credits.txt'>
                Film credits, original sources and licenses
            </a>
        </section>
    )
}
