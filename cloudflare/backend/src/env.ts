export interface Env {
  DB: D1Database;
  APP_ORIGINS: string;
  API_ORIGIN?: string;
  BETTER_AUTH_SECRET?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  BOOTSTRAP_TOKEN?: string;
}
