const ipRequests = new Map<string, number[]>()
const RATE_LIMIT_MAX = 3
const RATE_LIMIT_WINDOW = 60 * 60 * 1000

function getClientIP(event: any): string {
  return getRequestIP(event, { xForwardedFor: true }) || (event.node?.req?.socket?.remoteAddress) || 'unknown'
}

function pruneAndCheckRateLimit(ip: string): boolean {
  const now = Date.now()
  const windowStart = now - RATE_LIMIT_WINDOW

  let timestamps = ipRequests.get(ip) || []
  timestamps = timestamps.filter(t => t > windowStart)

  if (timestamps.length >= RATE_LIMIT_MAX) {
    return true
  }

  timestamps.push(now)
  ipRequests.set(ip, timestamps)
  return false
}

export function isSpam(event: any, body: any): boolean {
  if (body.fax) return true
  const ip = getClientIP(event)
  return pruneAndCheckRateLimit(ip)
}
