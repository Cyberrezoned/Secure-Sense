// Server only: uses the Supabase service role key, which bypasses row level security.

/** Calls Supabase with the service role key, or returns null when accounts are not configured. */
export function service() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return async <T>(path: string, init: RequestInit = {}): Promise<T> => {
    const response = await fetch(`${url}${path}`, {
      ...init,
      cache: 'no-store',
      headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', ...init.headers },
    });
    if (!response.ok) throw new Error(`Supabase ${path.split('?')[0]} answered ${response.status}`);
    const text = await response.text();
    return (text ? JSON.parse(text) : null) as T;
  };
}

export type Learner = { id: string; email: string };

/**
 * Who is calling, from the access token the browser sends as
 * "Authorization: Bearer ...". Supabase checks the token, so a forged or
 * expired one returns null.
 */
export async function learnerFromRequest(request: Request): Promise<Learner | null> {
  const cloudflareUrl = process.env.NEXT_PUBLIC_CLOUDFLARE_AUTH_URL?.replace(/\/$/, '') ?? 'https://api.zeenthecyber.online';
  if (request.headers.get('cookie')) {
    const response = await fetch(`${cloudflareUrl}/api/auth/get-session`, {
      headers: { cookie: request.headers.get('cookie') ?? '' },
      cache: 'no-store',
    });
    if (response.ok) {
      const session = await response.json() as { session?: unknown; user?: { id?: string; email?: string } };
      if (session.session && session.user?.id && session.user.email) {
        return { id: session.user.id, email: session.user.email };
      }
    }
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
  if (!url || !anon || !token) return null;
  const response = await fetch(`${url}/auth/v1/user`, { headers: { apikey: anon, authorization: `Bearer ${token}` }, cache: 'no-store' });
  if (!response.ok) return null;
  const user = (await response.json()) as { id?: string; email?: string };
  return user.id && user.email ? { id: user.id, email: user.email } : null;
}
