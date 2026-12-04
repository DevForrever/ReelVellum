import { toNextJsHandler } from 'better-auth/next-js'
import { getAuth } from '@/shared/auth/server'

export const { GET, POST } = toNextJsHandler((request) => {
    if (!process.env.DATABASE_URL || !process.env.BETTER_AUTH_URL || !process.env.BETTER_AUTH_SECRET) {
        return Promise.resolve(
            Response.json({ message: 'Accounts are unavailable until the server is configured.' }, { status: 503 })
        )
    }
    return getAuth().handler(request)
})
