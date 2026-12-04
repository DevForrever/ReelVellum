'use client'

import { useActionState, useState } from 'react'
import { Button } from '@/shared/ui/button'
import { changeEntry } from './actions'

export function JournalForm({
    movieId,
    rating,
    review
}: {
    movieId: number
    rating: number | null
    review: string | null
}) {
    const [draft, setDraft] = useState(review ?? '')
    const [score, setScore] = useState(String(rating ?? ''))
    const [message, submit, pending] = useActionState(async (_previous: string, form: FormData) => {
        const selected = String(form.get('rating') ?? '')
        const saved = await changeEntry({
            movieId,
            kind: 'journal',
            rating: selected ? Number(selected) : null,
            review: String(form.get('review') ?? '')
        })
        return saved.error || 'Your journal entry is saved.'
    }, '')
    return (
        <form action={submit} className='grid max-w-[680px] gap-[18px]'>
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Your rating
                <select
                    className='block w-full min-w-0 rounded-[7px] border border-border bg-background px-3 py-2.5 font-normal text-foreground disabled:opacity-55'
                    name='rating'
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                >
                    <option value=''>Unrated</option>
                    {[1, 2, 3, 4, 5].map((score) => (
                        <option key={score} value={score}>
                            {score} / 5
                        </option>
                    ))}
                </select>
            </label>
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Your public review
                <textarea
                    className='block w-full min-w-0 rounded-[7px] border border-border bg-background px-3 py-2.5 font-normal text-foreground disabled:opacity-55'
                    name='review'
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={3000}
                    rows={4}
                    placeholder='What stayed with you after the credits?'
                />
            </label>
            <p className='text-[0.85rem] text-muted-foreground leading-[1.55]'>
                A rating or review adds this film to your watched history. Clear a field and save to remove it.
            </p>
            <div className='flex flex-wrap items-center gap-2.5'>
                <Button disabled={pending}>{pending ? 'Saving…' : 'Save entry'}</Button>
                <span className='text-muted-foreground' role='status'>
                    {message}
                </span>
            </div>
        </form>
    )
}
