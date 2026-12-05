// Server-side session shim.
// The starter used Clerk; we run on each product's own session instead.
// Replace the body of readSession() with the product's cookie/session check
// (Pushly: session cookie -> D1 users; Nexora: sessions table; Chatora: workspace token).
import { cookies } from 'next/headers';

export type Session = {
  userId: string | null;
  orgId: string | null;
  orgRole: string | null;
  sessionClaims: Record<string, unknown> | null;
};

const COOKIE = process.env.SESSION_COOKIE_NAME || 'session';

async function readSession(): Promise<Session> {
  const jar = await cookies();
  const userId = jar.get(COOKIE)?.value || null;
  return { userId, orgId: null, orgRole: null, sessionClaims: null };
}

// Clerk's auth() is also callable as auth.protect(); keep that shape.
export const auth = Object.assign(readSession, {
  protect: async (): Promise<Session> => readSession()
});

export async function currentUser() {
  const { userId } = await auth();
  if (!userId) return null;
  return { id: userId, fullName: '', emailAddresses: [{ emailAddress: '' }], imageUrl: '' };
}

// Used by src/proxy.ts. Real route protection lives in the product worker.
export function clerkMiddleware() {
  return async function middleware() {
    return;
  };
}

export const createRouteMatcher = (_patterns: string[]) => (_req: Request) => false;
