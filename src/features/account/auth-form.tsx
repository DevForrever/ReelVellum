'use client'

import { useState, type SubmitEvent } from 'react'
import { createAuthClient } from 'better-auth/react'
import Link from 'next/link'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'

const auth = createAuthClient()

export function AuthForm({ register, next }: { register: boolean; next: string }) {
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    const submitLabel = register ? 'Create account' : 'Sign in'
    const alternatePath = register ? '/sign-in' : '/sign-up'

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        const email = String(form.get('email')).trim()
        const password = String(form.get('password'))
        setBusy(true)
        setError('')

        try {
            const response = register
                ? await auth.signUp.email({ name: String(form.get('name')).trim(), email, password })
                : await auth.signIn.email({ email, password })

            if (!response.error) {
                window.location.assign(next)
            } else if (response.error.status === 429) {
                setError('Too many attempts. Try again later.')
            } else {
                setError(
                    register
                        ? 'Could not create your account. Check your details or sign in.'
                        : 'Could not sign in. Check your email and password.'
                )
            }
        } catch {
            setError('The account service is unavailable. Try again shortly.')
        } finally {
            setBusy(false)
        }
    }

    return (
        <form
            className='grid w-full max-w-110 gap-4.5 rounded-2xl border border-border bg-card p-7.5 mobile:p-5.5'
            onSubmit={handleSubmit}
        >
            <h1 className='font-display text-5xl leading-tight tracking-tight wrap-anywhere'>
                {register ? 'Create an account' : 'Welcome back'}
            </h1>
            <p className='leading-normal text-muted-foreground'>
                {register ? 'Keep your watchlist, ratings and reviews together.' : 'Sign in to your film library.'}
            </p>
            {register && (
                <label className='field-label'>
                    Display name
                    <Input name='name' autoComplete='nickname' required maxLength={80} />
                </label>
            )}
            <label className='field-label'>
                Email
                <Input name='email' type='email' autoComplete='email' required />
            </label>
            <label className='field-label'>
                Password
                <Input
                    name='password'
                    type='password'
                    autoComplete={register ? 'new-password' : 'current-password'}
                    minLength={register ? 8 : undefined}
                    maxLength={128}
                    required
                />
            </label>
            {error && (
                <p role='alert' className='my-3 text-sm leading-normal text-muted-foreground'>
                    {error}
                </p>
            )}
            <Button disabled={busy}>{busy ? 'Please wait…' : submitLabel}</Button>
            <Link className='text-primary hover:underline' href={`${alternatePath}?next=${encodeURIComponent(next)}`}>
                {register ? 'Already registered? Sign in' : 'New here? Create an account'}
            </Link>
        </form>
    )
}

export function SignOut() {
    const [message, setMessage] = useState('')

    async function handleSignOut() {
        try {
            const { error } = await auth.signOut()
            if (!error) {
                window.location.assign('/')
                return
            }
            setMessage('Could not sign out. Try again.')
        } catch {
            setMessage('Could not sign out. Try again.')
        }
    }

    return (
        <>
            <Button variant='outline' onClick={handleSignOut}>
                Sign out
            </Button>
            <span role='status'>{message}</span>
        </>
    )
}
