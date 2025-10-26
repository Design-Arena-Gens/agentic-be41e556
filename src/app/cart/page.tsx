import { getIronSession, IronSessionData } from 'iron-session/edge';
import { cookies } from 'next/headers';
import { getAllProducts } from '@/lib/products';
import Link from 'next/link';

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'insecure_dev_secret_change_me_please_32chars',
  cookieName: 'tharu_cart',
  cookieOptions: { secure: process.env.NODE_ENV === 'production', httpOnly: true, sameSite: 'lax', path: '/' },
} as const;

type CartSession = IronSessionData & { cart?: Record<string, number> };

export default async function CartPage() {
  const req = new Request('http://local');
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions) as CartSession;
  const items = session.cart || {};
  const products = await getAllProducts();
  const enriched = Object.entries(items).map(([id, qty]) => {
    const p = products.find(pp => pp.id === id);
    return p ? { ...p, quantity: qty } : undefined;
  }).filter(Boolean) as Array<ReturnType<typeof Object.assign> & { quantity: number }>;

  const subtotal = enriched.reduce((sum, p) => sum + p.price * p.quantity, 0);

  async function checkout() {
    'use server';
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + '/api/checkout', { method: 'POST' });
    return res.json();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>
      {enriched.length === 0 ? (
        <div>
          Cart is empty. <Link href="/products" className="underline">Browse products</Link>.
        </div>
      ) : (
        <div className="space-y-4">
          {enriched.map(p => (
            <div key={p.id} className="flex items-center justify-between border rounded p-3">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm opacity-70">Qty: {p.quantity}</div>
              </div>
              <div className="font-semibold">${((p.price * p.quantity)/100).toFixed(2)}</div>
            </div>
          ))}
          <div className="flex items-center justify-between border-t pt-4">
            <div className="opacity-70">Subtotal</div>
            <div className="font-semibold">${(subtotal/100).toFixed(2)}</div>
          </div>
          <form action={checkout}>
            <button className="px-4 py-2 rounded bg-accent text-white">Proceed to Checkout</button>
          </form>
        </div>
      )}
    </div>
  );
}
