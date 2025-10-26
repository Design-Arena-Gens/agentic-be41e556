import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="grid md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Tharu & Nepali Handcrafted Goods</h1>
          <p className="text-muted-foreground">Discover attire, jewelry, instruments, and decor that carry stories from the Terai to the Himalayas.</p>
          <div className="flex gap-3">
            <Link href="/products" className="px-4 py-2 rounded bg-primary text-white">Shop products</Link>
            <a href="#culture" className="px-4 py-2 rounded border">Learn culture</a>
          </div>
        </div>
        <div className="relative aspect-[16/10]">
          <Image src="https://images.unsplash.com/photo-1578926375605-eaf7559b145d?q=80&w=1600&auto=format&fit=crop" alt="Tharu culture" fill className="object-cover rounded" />
        </div>
      </section>

      <section id="culture" className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Attire', img: 'https://images.unsplash.com/photo-1602232058246-ee08f2091634?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Jewelry', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop' },
          { title: 'Instruments', img: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?q=80&w=1200&auto=format&fit=crop' },
        ].map((c) => (
          <div key={c.title} className="rounded overflow-hidden border">
            <div className="relative h-44">
              <Image src={c.img} alt={c.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{c.title}</h3>
            </div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Featured</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((n) => (
            <Link href="/products" key={n} className="border rounded p-3 hover:shadow">
              <div className="relative h-36 mb-2">
                <Image src={`https://picsum.photos/seed/tharu${n}/400/300`} alt="Product" fill className="object-cover rounded" />
              </div>
              <div className="text-sm">Handcrafted item #{n}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
