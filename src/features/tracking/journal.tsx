'use client'

import { useActionState, useState } from 'react'
import type { LibraryEntry } from '@/entities/library/model'
import { Button } from '@/shared/ui/button'
import { changeEntry } from './actions'

type JournalProps = Pick<LibraryEntry, 'movieId' | 'rating' | 'review'>

export function JournalForm({ movieId, rating, review }: JournalProps) {
    const [draft, setDraft] = useState(review ?? '')
    const [score, setScore] = useState(String(rating ?? ''))
    const [message, submit, pending] = useActionState(async (_previous: string, form: FormData) => {
        const selected = form.get('rating')
        const { error } = await changeEntry({
            movieId,
            kind: 'journal',
            rating: selected ? Number(selected) : null,
            review: String(form.get('review') ?? '')
        })
        return error ?? 'Your journal entry is saved.'
    }, '')

    return (
        <form action={submit} className='grid max-w-170 gap-4.5'>
            <label className='field-label'>
                Your rating
                <select className='form-control' name='rating' value={score} onChange={(e) => setScore(e.target.value)}>
                    <option value=''>Unrated</option>
                    {[1, 2, 3, 4, 5].map((value) => (
                        <option key={value} value={value}>
                            {value} / 5
                        </option>
                    ))}
                </select>
            </label>
            <label className='field-label'>
                Your public review
                <textarea
                    className='form-control'
                    name='review'
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={3000}
                    rows={4}
                    placeholder='What stayed with you after the credits?'
                />
            </label>
            <p className='text-sm text-muted-foreground leading-normal'>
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
