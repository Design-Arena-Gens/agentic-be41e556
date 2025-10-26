import { getIronSession } from 'iron-session/edge';
import { cookies } from 'next/headers';

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'insecure_dev_secret_change_me_please_32chars',
  cookieName: 'tharu_auth',
  cookieOptions: { secure: process.env.NODE_ENV === 'production', httpOnly: true, sameSite: 'lax', path: '/' },
} as const;

export async function POST(req: Request) {
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  session.destroy();
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: res.headers });
}
