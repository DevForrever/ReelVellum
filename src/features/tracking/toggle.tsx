'use client'

import { Bookmark, Check, Eye, Heart, Plus } from 'lucide-react'
import Link from 'next/link'
import { startTransition, useActionState } from 'react'
import { Button } from '@/shared/ui/button'
import { changeEntry } from './actions'

const toggles = {
    watchlist: { icon: Bookmark, label: 'Watchlist', activeLabel: 'In watchlist' },
    favorite: { icon: Heart, label: 'Favorite', activeLabel: 'Favorited' },
    watched: { icon: Eye, label: 'Mark watched', activeLabel: 'Watched' }
}

type ToggleProps = {
    movieId: number
    kind: keyof typeof toggles
    active: boolean
    signedIn: boolean
    hero?: boolean
}

export function TrackingToggle({ movieId, kind, active, signedIn, hero }: ToggleProps) {
    const [error, toggle, pending] = useActionState(async () => {
        const saved = await changeEntry({ movieId, kind, active: !active })
        return saved.error
    }, null)

    const { icon, label, activeLabel } = toggles[kind]
    const InactiveIcon = hero ? Plus : icon
    const text = active ? activeLabel : label
    const watchlistAction = active ? 'Remove from watchlist' : 'Add to watchlist'
    const description = kind === 'watchlist' ? watchlistAction : text
    const variant = hero ? 'glass' : 'outline'
    const content = (
        <>
            {active ? <Check size={17} /> : <InactiveIcon size={17} />}
            {text}
        </>
    )

    if (!signedIn) {
        const href = '/sign-in?next=' + encodeURIComponent('/movies/' + movieId)
        return (
            <Button asChild variant={variant} className='text-inherit'>
                <Link href={href} aria-label={description} title={description}>
                    {content}
                </Link>
            </Button>
        )
    }

    return (
        <div>
            <Button
                type='button'
                variant={variant}
                className={active ? 'border-primary text-primary' : undefined}
                aria-label={description}
                title={description}
                aria-pressed={active}
                disabled={pending}
                onClick={() => startTransition(toggle)}
            >
                {content}
            </Button>
            {!pending && error && (
                <span role='alert' className='my-3 block text-sm text-warning'>
                    {error}
                </span>
            )}
        </div>
    )
}
