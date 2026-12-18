const allowedPath = /^\/(?:profile|library(?:\?tab=(?:watchlist|favorites|watched|reviews))?|movies\/[1-9]\d*)$/

export function returnPath(value: unknown) {
    return typeof value === 'string' && allowedPath.test(value) ? value : '/profile'
}
