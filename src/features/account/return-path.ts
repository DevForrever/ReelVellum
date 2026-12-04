export function returnPath(value: unknown) {
    if (
        typeof value !== 'string' ||
        !/^\/(?:profile|library(?:\?tab=(?:watchlist|favorites|watched|reviews))?|movies\/[1-9]\d*)$/.test(value)
    )
        return '/profile'
    return value
}
