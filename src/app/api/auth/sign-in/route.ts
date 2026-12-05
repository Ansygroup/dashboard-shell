// Sign-in route. Replace the body with the product's own credential check
// (Pushly: users table + google_sub; Nexora: users/sessions tables; Chatora: workspace token).
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const COOKIE = process.env.SESSION_COOKIE_NAME || 'session';

export async function POST(req: NextRequest) {
  const { email } = (await req.json().catch(() => ({}))) as { email?: string };
  if (!email) return NextResponse.json({ error: 'email required' }, { status: 400 });
  const jar = await cookies();
  jar.set(COOKIE, email, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 7 });
  return NextResponse.json({ ok: true });
}
