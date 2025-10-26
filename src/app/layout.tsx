import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tharu Store',
  description: 'E-commerce dedicated to Tharu and Nepali culture',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="border-b sticky top-0 z-40 bg-white/80 dark:bg-black/40 backdrop-blur">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="font-semibold text-lg">Tharu Store</Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/products">Products</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/login">Login</Link>
              <button data-theme-toggle className="px-3 py-1 border rounded" aria-label="Toggle theme">Theme</button>
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main className="container py-8 min-h-[calc(100vh-8rem)]">{children}</main>
        <footer className="border-t py-8 text-center text-sm opacity-80">
          © {new Date().getFullYear()} Tharu Store — Celebrating Tharu & Nepali culture
        </footer>
      </body>
    </html>
  );
}

function ThemeToggle() {
  return (
    <script dangerouslySetInnerHTML={{ __html: `
      try {
        const key = 'theme-toggle-v1';
        function set(t){document.documentElement.classList.toggle('dark', t==='dark');localStorage.setItem(key,t)}
        function get(){return localStorage.getItem(key)||'system'}
        function sys(){return window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
        function apply(){const v=get(); set(v==='system'?sys():v)}
        if(!window.__thm){window.__thm=1;apply();window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',apply);}
        document.addEventListener('click',e=>{const t=e.target.closest('[data-theme-toggle]'); if(!t) return; const v=get(); const n=v==='light'?'dark':(v==='dark'?'system':'light'); set(n==='system'?sys():n); t.setAttribute('data-mode', n);});
      } catch {}
    ` }} />
  );
}
