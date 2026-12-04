import 'server-only'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

function connect(url: string) {
    return drizzle(postgres(url, { max: 5, prepare: false, idle_timeout: 20 }), { schema })
}

let database: ReturnType<typeof connect> | undefined

export function getDb() {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required for account and library access.')
    return (database ??= connect(process.env.DATABASE_URL))
}
