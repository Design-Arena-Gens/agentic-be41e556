import { getIronSession } from 'iron-session/edge';
 
import bcrypt from 'bcryptjs';

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'insecure_dev_secret_change_me_please_32chars',
  cookieName: 'tharu_auth',
  cookieOptions: { secure: process.env.NODE_ENV === 'production', httpOnly: true, sameSite: 'lax', path: '/' },
} as const;

// Demo user (replace with DB in production)
const demoUser = {
  id: 'u1',
  email: 'demo@tharu.store',
  passwordHash: bcrypt.hashSync('tharu123', 10),
  name: 'Demo User'
};

export async function POST(req: Request) {
  const { email, password } = await req.json();
  if (!email || !password) return new Response('Bad Request', { status: 400 });
  const valid = email === demoUser.email && bcrypt.compareSync(password, demoUser.passwordHash);
  if (!valid) return new Response('Unauthorized', { status: 401 });

  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  (session as any).userId = demoUser.id;
  await session.save();
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers: res.headers });
}
