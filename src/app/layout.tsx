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
                <a className='skip' href='#main'>
                    Skip to content
                </a>
                <Header />
                <main id='main' className='frame'>
                    {children}
                </main>
                <footer className='frame'>
                    <Brand />
                    <Link href='/credits'>Credits &amp; sources</Link>
                </footer>
            </body>
        </html>
    )
}
