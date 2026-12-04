import { sql } from 'drizzle-orm'
import {
    bigint,
    boolean,
    check,
    index,
    integer,
    jsonb,
    pgTable,
    primaryKey,
    real,
    smallint,
    text,
    timestamp,
    uniqueIndex
} from 'drizzle-orm/pg-core'

const instant = (name: string) => timestamp(name, { withTimezone: true })
const createdAt = () => instant('created_at').notNull().defaultNow()
const updatedAt = () => instant('updated_at').notNull().defaultNow()

export const user = pgTable('user', {
    id: text().primaryKey(),
    name: text().notNull(),
    email: text().notNull().unique(),
    emailVerified: boolean('email_verified').notNull().default(false),
    image: text(),
    createdAt: createdAt(),
    updatedAt: updatedAt()
})

export const session = pgTable(
    'session',
    {
        id: text().primaryKey(),
        token: text().notNull().unique(),
        expiresAt: instant('expires_at').notNull(),
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        ipAddress: text('ip_address'),
        userAgent: text('user_agent'),
        createdAt: createdAt(),
        updatedAt: updatedAt()
    },
    (t) => [index('session_user_idx').on(t.userId)]
)

export const account = pgTable(
    'account',
    {
        id: text().primaryKey(),
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        accountId: text('account_id').notNull(),
        providerId: text('provider_id').notNull(),
        password: text(),
        accessToken: text('access_token'),
        refreshToken: text('refresh_token'),
        idToken: text('id_token'),
        accessTokenExpiresAt: instant('access_token_expires_at'),
        refreshTokenExpiresAt: instant('refresh_token_expires_at'),
        scope: text(),
        createdAt: createdAt(),
        updatedAt: updatedAt()
    },
    (t) => [index('account_user_idx').on(t.userId), uniqueIndex('account_provider_idx').on(t.providerId, t.accountId)]
)

export const verification = pgTable(
    'verification',
    {
        id: text().primaryKey(),
        identifier: text().notNull(),
        value: text().notNull(),
        expiresAt: instant('expires_at').notNull(),
        createdAt: createdAt(),
        updatedAt: updatedAt()
    },
    (t) => [index('verification_identifier_idx').on(t.identifier)]
)

export const rateLimit = pgTable('rate_limit', {
    id: text().primaryKey(),
    key: text().notNull().unique(),
    count: integer().notNull(),
    lastRequest: bigint('last_request', { mode: 'number' }).notNull()
})

export const films = pgTable('film', {
    id: integer().primaryKey(),
    title: text().notNull(),
    releaseDate: text('release_date').notNull(),
    genreIds: integer('genre_ids').array().notNull(),
    poster: text(),
    backdrop: text(),
    overview: text().notNull(),
    rating: real(),
    runtime: integer(),
    director: text(),
    cast: jsonb().$type<{ name: string; character: string }[]>().notNull()
})

export const entries = pgTable(
    'library_entry',
    {
        userId: text('user_id')
            .notNull()
            .references(() => user.id, { onDelete: 'cascade' }),
        movieId: integer('movie_id')
            .notNull()
            .references(() => films.id),
        watchlist: boolean().notNull().default(false),
        favorite: boolean().notNull().default(false),
        watchedAt: instant('watched_at'),
        rating: smallint(),
        review: text(),
        reviewedAt: instant('reviewed_at'),
        updatedAt: updatedAt()
    },
    (t) => [
        primaryKey({ columns: [t.userId, t.movieId] }),
        index('library_reviews_idx')
            .on(t.movieId, t.reviewedAt)
            .where(sql`${t.review} is not null`),
        check('library_rating_range', sql`${t.rating} between 1 and 5`),
        check('library_review_length', sql`length(${t.review}) between 1 and 3000`),
        check('library_review_date', sql`(${t.review} is null) = (${t.reviewedAt} is null)`),
        check(
            'library_journal_watched',
            sql`${t.watchedAt} is not null or (${t.rating} is null and ${t.review} is null)`
        )
    ]
)
