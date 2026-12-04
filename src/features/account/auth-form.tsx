'use client'
import { useState } from 'react'
import { createAuthClient } from 'better-auth/react'
import Link from 'next/link'
import { Input } from '@/shared/ui/input'
import { Button } from '@/shared/ui/button'
const auth = createAuthClient()
export function AuthForm({ register, next }: { register: boolean; next: string }) {
    const [error, setError] = useState(''),
        [busy, setBusy] = useState(false)
    return (
        <form
            className='grid w-full max-w-[440px] gap-[18px] rounded-[15px] border border-border bg-card p-[30px] mobile:p-[22px]'
            onSubmit={async (e) => {
                e.preventDefault()
                const data = new FormData(e.currentTarget)
                setBusy(true)
                setError('')
                try {
                    const email = String(data.get('email')).trim(),
                        password = String(data.get('password'))
                    const result = register
                        ? await auth.signUp.email({ name: String(data.get('name')).trim(), email, password })
                        : await auth.signIn.email({ email, password })
                    if (result.error)
                        setError(
                            result.error.status === 429
                                ? 'Too many attempts. Try again later.'
                                : register
                                  ? 'Could not create your account. Check your details or sign in.'
                                  : 'Could not sign in. Check your email and password.'
                        )
                    else window.location.assign(next)
                } catch {
                    setError('The account service is unavailable. Try again shortly.')
                } finally {
                    setBusy(false)
                }
            }}
        >
            <h1 className='font-display text-[3.2rem] leading-[1.08] tracking-[-0.035em] wrap-anywhere'>
                {register ? 'Create an account' : 'Welcome back'}
            </h1>
            <p className='leading-[1.55] text-muted-foreground'>
                {register ? 'Keep your watchlist, ratings and reviews together.' : 'Sign in to your film library.'}
            </p>
            {register && (
                <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                    Display name
                    <Input name='name' autoComplete='nickname' required maxLength={80} />
                </label>
            )}
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
                Email
                <Input name='email' type='email' autoComplete='email' required />
            </label>
            <label className='grid gap-[7px] text-sm/[1.5] font-[550]'>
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
                <p role='alert' className='my-3 text-[0.9rem] leading-[1.55] text-muted-foreground'>
                    {error}
                </p>
            )}
            <Button disabled={busy}>{busy ? 'Please wait…' : register ? 'Create account' : 'Sign in'}</Button>
            <Link
                className='text-primary hover:underline'
                href={(register ? '/sign-in' : '/sign-up') + '?next=' + encodeURIComponent(next)}
            >
                {register ? 'Already registered? Sign in' : 'New here? Create an account'}
            </Link>
        </form>
    )
}
export function SignOut() {
    const [message, setMessage] = useState('')
    return (
        <>
            <Button
                variant='outline'
                onClick={async () => {
                    try {
                        const result = await auth.signOut()
                        if (result.error) setMessage('Could not sign out. Try again.')
                        else window.location.assign('/')
                    } catch {
                        setMessage('Could not sign out. Try again.')
                    }
                }}
            >
                Sign out
            </Button>
            <span role='status'>{message}</span>
        </>
    )
}
