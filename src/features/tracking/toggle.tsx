'use client'

import { Bookmark, Check, Eye, Heart, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState, useTransition } from 'react'
import { Button } from '@/shared/ui/button'
import { changeEntry } from './actions'

const toggles = {
    watchlist: { icon: Bookmark, label: 'Watchlist', activeLabel: 'In watchlist' },
    favorite: { icon: Heart, label: 'Favorite', activeLabel: 'Favorited' },
    watched: { icon: Eye, label: 'Mark watched', activeLabel: 'Watched' }
}

export function TrackingToggle({
    movieId,
    kind,
    active,
    signedIn,
    compact = false,
    hero = false
}: {
    movieId: number
    kind: keyof typeof toggles
    active: boolean
    signedIn: boolean
    compact?: boolean
    hero?: boolean
}) {
    const [pending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)
    const toggle = toggles[kind]
    const inactiveIcon = hero ? Plus : toggle.icon
    const Icon = active ? Check : inactiveIcon
    const label = active ? toggle.activeLabel : toggle.label
    const watchlistAction = active ? 'Remove from watchlist' : 'Add to watchlist'
    const description = kind === 'watchlist' ? watchlistAction : label
    const size = compact ? 'icon' : 'default'
    const variant = hero || compact ? 'glass' : 'outline'
    const content = (
        <>
            <Icon size={17} />
            {!compact && label}
        </>
    )

    function handleToggle() {
        startTransition(async () => {
            setError(null)
            const { error } = await changeEntry({ movieId, kind, active: !active })
            setError(error)
        })
    }

    if (!signedIn) {
        return (
            <Button asChild variant={variant} size={size} className='text-inherit'>
                <Link
                    href={'/sign-in?next=' + encodeURIComponent('/movies/' + movieId)}
                    aria-label={description}
                    title={description}
                >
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
                size={size}
                className={active && !compact ? 'border-primary text-primary' : undefined}
                aria-label={description}
                title={description}
                aria-pressed={active}
                disabled={pending}
                onClick={handleToggle}
            >
                {content}
            </Button>
            {error && (
                <span role='alert' className='my-3 block text-sm text-warning'>
                    {error}
                </span>
            )}
        </div>
    )
}
