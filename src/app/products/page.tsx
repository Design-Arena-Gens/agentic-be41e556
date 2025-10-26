import { getAllProducts } from '@/lib/products';
import Image from 'next/image';
import AddToCartButton from './parts/AddToCartButton';

export const dynamic = 'force-dynamic';

export default async function ProductsPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const q = typeof searchParams.q === 'string' ? searchParams.q.toLowerCase() : '';
  const products = (await getAllProducts()).filter(p => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

  return (
    <div className="space-y-6">
      <form className="flex gap-2">
        <input name="q" placeholder="Search products" defaultValue={q} className="w-full border rounded px-3 py-2 bg-transparent" />
        <button className="px-4 py-2 rounded bg-primary text-white">Search</button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map(p => (
          <div key={p.id} className="border rounded p-3 flex flex-col">
            <div className="relative h-40 mb-2">
              <Image src={p.image} alt={p.name} fill className="object-cover rounded" />
            </div>
            <div className="font-medium">{p.name}</div>
            <div className="text-sm opacity-70 mb-2">{p.category}</div>
            <div className="mt-auto flex items-center justify-between">
              <div className="font-semibold">${(p.price/100).toFixed(2)}</div>
              <AddToCartButton id={p.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
