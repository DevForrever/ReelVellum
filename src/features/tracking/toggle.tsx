'use client'

import { Bookmark, Check, Eye, Heart, Plus } from 'lucide-react'
import Link from 'next/link'
import { useState, useTransition } from 'react'
import { Button } from '@/shared/ui/button'
import { changeEntry } from './actions'

type ToggleKind = 'watchlist' | 'favorite' | 'watched'
const labels = {
    watchlist: ['Watchlist', 'In watchlist'],
    favorite: ['Favorite', 'Favorited'],
    watched: ['Mark watched', 'Watched']
}
const icons = { watchlist: Bookmark, favorite: Heart, watched: Eye }

export function TrackingToggle({
    movieId,
    kind,
    active,
    signedIn,
    compact = false,
    hero = false
}: {
    movieId: number
    kind: ToggleKind
    active: boolean
    signedIn: boolean
    compact?: boolean
    hero?: boolean
}) {
    const [pending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)
    const Icon = active ? Check : hero ? Plus : icons[kind]
    const label = labels[kind][Number(active)]
    const description = kind === 'watchlist' ? (active ? 'Remove from watchlist' : 'Add to watchlist') : label
    const content = (
        <>
            <Icon size={17} />
            {!compact && label}
        </>
    )
    const style = active && !compact ? 'border-primary text-primary' : ''
    const variant = hero || compact ? 'glass' : 'outline'
    if (!signedIn)
        return (
            <Button asChild variant={variant} size={compact ? 'icon' : 'default'} className='text-inherit'>
                <Link
                    href={'/sign-in?next=' + encodeURIComponent('/movies/' + movieId)}
                    aria-label={description}
                    title={description}
                >
                    {content}
                </Link>
            </Button>
        )
    return (
        <div>
            <Button
                type='button'
                variant={variant}
                size={compact ? 'icon' : 'default'}
                className={style}
                aria-label={description}
                title={description}
                aria-pressed={active}
                disabled={pending}
                onClick={() =>
                    startTransition(async () => {
                        setError(null)
                        const saved = await changeEntry({ movieId, kind, active: !active })
                        setError(saved.error)
                    })
                }
            >
                {content}
            </Button>
            {error && (
                <span role='alert' className='my-3 block text-[0.9rem] text-[#f1c887]'>
                    {error}
                </span>
            )}
        </div>
    )
}
