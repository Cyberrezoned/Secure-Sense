/**
 * Limits how often one visitor can call a server action that costs money or
 * sends mail.
 *
 * With Upstash configured the count is shared across server instances.
 * Without it each instance counts in memory, which still stops a simple flood.
 * If the visitor's address cannot be determined the request is allowed: a
 * limiter fault must not stop real enquiries.
 */
type Limit = { max: number; windowSeconds: number };

const memory = new Map<string, number[]>();

function allowInMemory(key: string, { max, windowSeconds }: Limit) {
  const now = Date.now();
  const recent = (memory.get(key) ?? []).filter(time => now - time < windowSeconds * 1000);
  const allowed = recent.length < max;
  if (allowed) recent.push(now);
  memory.set(key, recent);
  // Keep the map from growing without bound on a long-lived instance.
  if (memory.size > 5000) memory.delete(memory.keys().next().value as string);
  return allowed;
}

async function visitorAddress(): Promise<string | null> {
  try {
    const { headers } = await import('next/headers');
    const list = await headers();
    return list.get('x-forwarded-for')?.split(',')[0]?.trim() || list.get('x-real-ip');
  } catch {
    return null;
  }
}

export async function allowRequest(action: string, limit: Limit): Promise<boolean> {
  const address = await visitorAddress();
  if (!address) return true;
  const key = `${action}:${address}`;

  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const [{ Ratelimit }, { Redis }] = await Promise.all([import('@upstash/ratelimit'), import('@upstash/redis')]);
      const limiter = new Ratelimit({ redis: Redis.fromEnv(), limiter: Ratelimit.slidingWindow(limit.max, `${limit.windowSeconds} s`), prefix: 'sulezeen' });
      return (await limiter.limit(key)).success;
    } catch {
      console.error('Shared rate limit unavailable; using the in-memory limit.');
    }
  }

  return allowInMemory(key, limit);
}
