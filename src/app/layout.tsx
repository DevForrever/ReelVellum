import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import Link from 'next/link'
import { Header } from '@/widgets/navigation/header'
import { Brand } from '@/shared/ui/brand'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './globals.css'

export const metadata: Metadata = {
    title: { default: 'Discover films · ReelVellum', template: '%s · ReelVellum' },
    description: 'Discover cinema and keep a personal film journal.'
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang='en' className={GeistSans.variable}>
            <body>
                <a className='fixed -top-20 z-20 bg-card p-[0.7rem] focus:top-0' href='#main'>
                    Skip to content
                </a>
                <Header />
                <main id='main' className='mx-auto w-[min(91.5%,1380px)] mobile:w-[92%] flex-1'>
                    {children}
                </main>
                <footer className='mx-auto w-[min(91.5%,1380px)] mobile:w-[92%] mt-12 flex items-center justify-between border-t border-border py-[26px] text-[0.85rem] text-muted-foreground'>
                    <Brand footer />
                    <Link href='/credits'>Credits &amp; sources</Link>
                </footer>
            </body>
        </html>
    )
}
