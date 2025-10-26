"use client";
import { useState, FormEvent } from 'react';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const form = e.currentTarget;
    const email = new FormData(form).get('email') as string;
    const password = new FormData(form).get('password') as string;
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) });
    if (!res.ok) setError('Invalid credentials'); else window.location.href = '/';
    setLoading(false);
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input name="email" type="email" placeholder="Email" className="w-full border rounded px-3 py-2 bg-transparent" required />
        <input name="password" type="password" placeholder="Password" className="w-full border rounded px-3 py-2 bg-transparent" required />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={loading} className="px-4 py-2 rounded bg-primary text-white w-full">{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  );
}
