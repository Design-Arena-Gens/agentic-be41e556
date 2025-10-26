import { getIronSession, IronSessionData } from 'iron-session/edge';
import { z } from 'zod';

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'insecure_dev_secret_change_me_please_32chars',
  cookieName: 'tharu_cart',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  },
} as const;

const addSchema = z.object({ id: z.string(), quantity: z.number().int().min(1).max(10) });

type CartSession = IronSessionData & { cart?: Record<string, number> } & { save: () => Promise<void> };

export async function GET(req: Request) {
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions) as CartSession;
  if (!session.cart) session.cart = {};
  return new Response(JSON.stringify(session.cart), { headers: res.headers });
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = addSchema.safeParse({ ...body, quantity: Number(body.quantity) });
  if (!parsed.success) return new Response('Bad Request', { status: 400 });
  const { id, quantity } = parsed.data;

  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions) as CartSession;
  if (!session.cart) session.cart = {};
  session.cart[id] = (session.cart[id] || 0) + quantity;
  await session.save();
  return new Response(JSON.stringify({ ok: true }), { headers: res.headers });
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions) as CartSession;
  if (!session.cart) session.cart = {};
  if (id) delete session.cart[id];
  await session.save();
  return new Response(JSON.stringify({ ok: true }), { headers: res.headers });
}
