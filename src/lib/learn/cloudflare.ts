'use client';

export const cloudflareAuthUrl =
  process.env.NEXT_PUBLIC_CLOUDFLARE_AUTH_URL?.replace(/\/$/, '') ??
  'https://api.zeenthecyber.online';

export const accountsEnabled = Boolean(cloudflareAuthUrl);

type AuthError = { message?: string; code?: string; status?: number };
type Session = { user: { id: string; email: string } } | null;
type Listener = (event: string, session: Session) => void;
type ProjectReview = { course: string; status: string; feedback: string | null };
type LearnerTable = 'learner_progress' | 'project_submissions';
type ProgressQueryResult = { data: { data: Record<string, unknown> } | null; error: AuthError | null };
type ProjectsQueryResult = { data: ProjectReview[] | null; error: AuthError | null };
type QueryResult = ProgressQueryResult | ProjectsQueryResult;

const listeners = new Set<Listener>();
let latestSession: Session = null;
let pendingReset: { email: string; otp: string } | null = null;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

async function api(path: string, init: RequestInit = {}) {
  const response = await fetch(`${cloudflareAuthUrl}${path}`, {
    ...init,
    credentials: 'include',
    cache: 'no-store',
    headers: { 'content-type': 'application/json', ...init.headers },
  });
  const text = await response.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      throw new Error(`Cloudflare API returned an invalid response (HTTP ${response.status}).`);
    }
  }
  return { response, body };
}

async function refreshSession(event: string) {
  const { response, body } = await api('/api/auth/get-session');
  if (response.status === 401) {
    latestSession = null;
  } else if (!response.ok) {
    throw new Error(`Cloudflare session request failed (HTTP ${response.status}).`);
  } else if (body === null || (isRecord(body) && body.session == null && body.user == null)) {
    latestSession = null;
  } else if (
    isRecord(body) &&
    isRecord(body.user) &&
    typeof body.user.id === 'string' &&
    typeof body.user.email === 'string' &&
    body.session
  ) {
    latestSession = { user: { id: body.user.id, email: body.user.email } };
  } else {
    throw new Error('Cloudflare API returned an invalid session response.');
  }
  listeners.forEach(listener => listener(event, latestSession));
  return latestSession;
}

function errorFrom(body: unknown, status: number): AuthError {
  const record = isRecord(body) ? body : null;
  return {
    message: typeof record?.message === 'string' ? record.message : `Request failed (HTTP ${status}).`,
    code: typeof record?.code === 'string' ? record.code : undefined,
    status,
  };
}

function fromTable(table: 'learner_progress'): Promise<ProgressQueryResult>;
function fromTable(table: 'project_submissions'): Promise<ProjectsQueryResult>;
async function fromTable(table: LearnerTable): Promise<QueryResult> {
  if (table === 'learner_progress') {
    const { response, body } = await api('/api/learn/progress');
    if (!response.ok) return { data: null, error: errorFrom(body, response.status) };
    if (!isRecord(body) || !isRecord(body.data)) {
      return { data: null, error: { message: 'The progress response was invalid.' } };
    }
    return { data: { data: body.data }, error: null };
  }
  const { response, body } = await api('/api/learn/projects');
  if (!response.ok) return { data: null, error: errorFrom(body, response.status) };
  if (!isRecord(body) || !Array.isArray(body.projects)) {
    return { data: null, error: { message: 'The project response was invalid.' } };
  }
  const projects: ProjectReview[] = [];
  for (const project of body.projects) {
    if (
      !isRecord(project) ||
      typeof project.course !== 'string' ||
      typeof project.status !== 'string' ||
      (project.feedback !== null && typeof project.feedback !== 'string')
    ) {
      return { data: null, error: { message: 'The project response was invalid.' } };
    }
    projects.push({ course: project.course, status: project.status, feedback: project.feedback });
  }
  return { data: projects, error: null };
}

const cloudflareAuth = {
  auth: {
    async getSession() {
      await refreshSession('GET_SESSION');
      return { data: { session: latestSession } };
    },
    onAuthStateChange(listener: Listener) {
      listeners.add(listener);
      void refreshSession('INITIAL_SESSION').catch(error => {
        console.error('Could not load the learner session.', error);
      });
      return { data: { subscription: { unsubscribe: () => listeners.delete(listener) } } };
    },
    async signUp({ email, password }: { email: string; password: string; options?: unknown }) {
      const { response, body } = await api('/api/auth/sign-up/email', {
        method: 'POST',
        body: JSON.stringify({ name: email.split('@')[0], email, password }),
      });
      if (!response.ok) return { data: null, error: errorFrom(body, response.status) };
      const session = await refreshSession('SIGNED_UP');
      return { data: { session }, error: null };
    },
    async signInWithPassword({ email, password }: { email: string; password: string }) {
      const { response, body } = await api('/api/auth/sign-in/email', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) return { error: errorFrom(body, response.status) };
      if (!await refreshSession('SIGNED_IN')) {
        return { error: { message: 'Sign-in completed, but no session was created.', code: 'session_missing' } };
      }
      return { error: null };
    },
    async signInWithOtp({ email }: { email: string; options?: unknown }) {
      const { response, body } = await api('/api/auth/email-otp/send-verification-otp', {
        method: 'POST',
        body: JSON.stringify({ email, type: 'sign-in' }),
      });
      return response.ok ? { error: null } : { error: errorFrom(body, response.status) };
    },
    async verifyOtp({ email, token, type }: { email: string; token: string; type: 'email' | 'recovery' | 'signup' | 'magiclink' }) {
      if (type === 'recovery') {
        const { response, body } = await api('/api/auth/email-otp/check-verification-otp', {
          method: 'POST',
          body: JSON.stringify({ email, otp: token, type: 'forget-password' }),
        });
        if (response.ok) {
          pendingReset = { email, otp: token };
          return { error: null };
        }
        return { error: errorFrom(body, response.status) };
      }
      const path = type === 'email' || type === 'signup'
        ? '/api/auth/email-otp/verify-email'
        : '/api/auth/sign-in/email-otp';
      const { response, body } = await api(path, {
        method: 'POST',
        body: JSON.stringify({ email, otp: token }),
      });
      if (!response.ok) return { error: errorFrom(body, response.status) };
      const session = await refreshSession('SIGNED_IN');
      if (type !== 'email' && !session) {
        return { error: { message: 'The code was accepted, but no session was created.', code: 'session_missing' } };
      }
      return { error: null };
    },
    async resend({ type, email }: { type: 'signup' | 'email' | 'signin'; email: string; options?: unknown }) {
      const otpType = type === 'signup' ? 'email-verification' : type === 'email' ? 'email-verification' : 'sign-in';
      const { response, body } = await api('/api/auth/email-otp/send-verification-otp', {
        method: 'POST',
        body: JSON.stringify({ email, type: otpType }),
      });
      return response.ok ? { error: null } : { error: errorFrom(body, response.status) };
    },
    async resetPasswordForEmail(email: string, _options?: unknown) {
      const { response, body } = await api('/api/auth/email-otp/request-password-reset', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
      return response.ok ? { error: null } : { error: errorFrom(body, response.status) };
    },
    async updateUser({ password }: { password: string }) {
      if (!pendingReset) {
        return { error: { message: 'Verify the password-reset code first.', code: 'reset_required' } };
      }
      const { response, body } = await api('/api/auth/email-otp/reset-password', {
        method: 'POST',
        body: JSON.stringify({ email: pendingReset.email, otp: pendingReset.otp, password }),
      });
      if (!response.ok) return { error: errorFrom(body, response.status) };
      pendingReset = null;
      await refreshSession('SIGNED_IN');
      return { error: null };
    },
    async signOut() {
      const { response, body } = await api('/api/auth/sign-out', { method: 'POST', body: '{}' });
      if (!response.ok) return { error: errorFrom(body, response.status) };
      latestSession = null;
      pendingReset = null;
      listeners.forEach(listener => listener('SIGNED_OUT', null));
      return { error: null };
    },
  },
  from(table: LearnerTable) {
    return {
      select(_columns: string) {
        return {
          eq(_field: string, value: string) {
            return {
              async maybeSingle(): Promise<{ data: unknown | null; error: AuthError | null }> {
                if (table === 'learner_progress') {
                  const loaded = await fromTable('learner_progress');
                  return { data: loaded.data, error: loaded.error };
                }
                const loaded = await fromTable('project_submissions');
                const rows = Array.isArray(loaded.data) ? loaded.data : [];
                const row = rows.find(item => item.course === value);
                return { data: row ?? null, error: loaded.error };
              },
            };
          },
          then(
            resolve: (value: { data: unknown[] | null; error: AuthError | null }) => unknown,
            reject?: (reason: unknown) => unknown,
          ) {
            const loaded = table === 'learner_progress'
              ? fromTable('learner_progress')
              : fromTable('project_submissions');
            return loaded.then(
              loaded => resolve({
                data: Array.isArray(loaded.data) ? loaded.data : loaded.data ? [loaded.data] : null,
                error: loaded.error,
              }),
              reject,
            );
          },
        };
      },
      async upsert(row: { data: unknown; user_id?: string; updated_at?: string }) {
        const { response, body } = await api('/api/learn/progress', {
          method: 'PUT',
          body: JSON.stringify({ userId: row.user_id, data: row.data }),
        });
        return { error: response.ok ? null : errorFrom(body, response.status) };
      },
    };
  },
  async rpc(_name: string, body: { p_user_id: string; p_course: string; p_link: string; p_notes: string }) {
    const { response, body: result } = await api('/api/learn/projects', {
      method: 'POST',
      body: JSON.stringify({
        userId: body.p_user_id,
        course: body.p_course,
        link: body.p_link,
        notes: body.p_notes,
      }),
    });
    return { error: response.ok ? null : errorFrom(result, response.status) };
  },
};

let client: Promise<typeof cloudflareAuth> | null = null;

export function getLearnerApi(): Promise<typeof cloudflareAuth> | null {
  if (!accountsEnabled) return null;
  client ??= Promise.resolve(cloudflareAuth);
  return client;
}
