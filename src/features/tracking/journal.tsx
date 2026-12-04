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
        <form action={submit} className='journal-form'>
            <label>
                Your rating
                <select className='field' name='rating' value={score} onChange={(e) => setScore(e.target.value)}>
                    <option value=''>Unrated</option>
                    {[1, 2, 3, 4, 5].map((score) => (
                        <option key={score} value={score}>
                            {score} / 5
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Your public review
                <textarea
                    className='field'
                    name='review'
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    maxLength={3000}
                    rows={4}
                    placeholder='What stayed with you after the credits?'
                />
            </label>
            <p className='form-help'>
                A rating or review adds this film to your watched history. Clear a field and save to remove it.
            </p>
            <div className='form-end'>
                <Button disabled={pending}>{pending ? 'Saving…' : 'Save entry'}</Button>
                <span role='status'>{message}</span>
            </div>
        </form>
    )
}
