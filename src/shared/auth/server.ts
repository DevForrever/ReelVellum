import 'server-only'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth'
import { getSessionCookie } from 'better-auth/cookies'
import { nextCookies } from 'better-auth/next-js'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { getDb } from '@/shared/db/client'
import * as schema from '@/shared/db/schema'

function createAuth() {
    const secret = process.env.BETTER_AUTH_SECRET
    const baseURL = process.env.BETTER_AUTH_URL
    if (!secret || secret.length < 32 || !baseURL) throw new Error('Authentication settings are incomplete.')
    return betterAuth({
        appName: 'ReelVellum',
        baseURL,
        secret,
        database: drizzleAdapter(getDb(), { provider: 'pg', schema, transaction: true }),
        emailAndPassword: { enabled: true, minPasswordLength: 8, maxPasswordLength: 128 },
        rateLimit: { storage: 'database' },
        plugins: [nextCookies()]
    })
}

let auth: ReturnType<typeof createAuth> | undefined
export function getAuth() {
    return (auth ??= createAuth())
}

export const getSession = cache(async () => {
    const requestHeaders = await headers()
    if (!getSessionCookie(requestHeaders)) return null
    return getAuth().api.getSession({ headers: requestHeaders })
})

export async function requireUser(returnTo: string) {
    const session = await getSession()
    if (!session) redirect('/sign-in?next=' + encodeURIComponent(returnTo))
    return session.user
}
