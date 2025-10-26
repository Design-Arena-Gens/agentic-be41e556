import Stripe from 'stripe';
import { getIronSession, IronSessionData } from 'iron-session/edge';
import { getAllProducts } from '@/lib/products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_123', { apiVersion: '2023-10-16' });

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'insecure_dev_secret_change_me_please_32chars',
  cookieName: 'tharu_cart',
  cookieOptions: { secure: process.env.NODE_ENV === 'production', httpOnly: true, sameSite: 'lax', path: '/' },
} as const;

type CartSession = IronSessionData & { cart?: Record<string, number> } & { save: () => Promise<void> };

export async function POST(req: Request) {
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions) as CartSession;
  const cart = session.cart || {};
  const products = await getAllProducts();
  const line_items = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(pp => pp.id === id);
    if (!p) return null;
    return {
      quantity: qty,
      price_data: {
        currency: 'usd',
        product_data: { name: p.name },
        unit_amount: p.price,
      },
    };
  }).filter(Boolean) as Stripe.Checkout.SessionCreateParams.LineItem[];

  if (line_items.length === 0) return new Response('Cart empty', { status: 400 });

  if (!process.env.STRIPE_SECRET_KEY || !process.env.NEXT_PUBLIC_BASE_URL) {
    // Fallback: simulate successful checkout
    session.cart = {};
    await session.save();
    return new Response(JSON.stringify({ ok: true, simulated: true }), { headers: res.headers });
  }

  const checkout = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items,
    success_url: process.env.NEXT_PUBLIC_BASE_URL + '/?success=1',
    cancel_url: process.env.NEXT_PUBLIC_BASE_URL + '/cart?canceled=1',
  });

  return new Response(JSON.stringify({ url: checkout.url }), { headers: res.headers });
}
