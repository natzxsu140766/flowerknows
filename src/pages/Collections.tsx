import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import type { Collection, Product } from '@/lib/catalog';
import { Reveal } from '@/components/Reveal';
import { CollectionArt } from '@/components/ProductArt';
import { FloatingDecor } from '@/components/Decor';

export default function Collections({
  collections,
  products,
  loading,
}: {
  collections: Collection[];
  products: Product[];
  loading: boolean;
}) {
  const countFor = (id: string) => products.filter((p) => p.collection_id === id).length;

  return (
    <div className="pt-32 pb-24">
      <section className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <FloatingDecor className="opacity-70" />
        <Reveal className="relative text-center max-w-2xl mx-auto">
          <p className="eyebrow flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" /> Six enchanted worlds
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">Collections</h1>
          <p className="mt-5 text-navy-soft text-lg leading-relaxed">
            Every Flower Knows series blooms from its own story. Pick a world and wander through
            its products — from baroque strawberries to moonlit mermaids.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? [...Array(6)].map((_, i) => (
                <div key={i} className="rounded-3xl bg-white/60 shadow-card h-[420px] animate-pulse" />
              ))
            : collections.map((c, i) => (
                <Reveal key={c.id} delay={(i % 3) * 120}>
                  <Link
                    to={`/collections/${c.id}`}
                    className="group block rounded-3xl overflow-hidden bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <CollectionArt
                        theme={c.theme}
                        className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                      />
                      <span
                        className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 text-xs tracking-[0.14em] uppercase font-medium shadow-card"
                        style={{ color: c.accent }}
                      >
                        {countFor(c.id)} products
                      </span>
                    </div>
                    <div className="p-6">
                      <h2 className="font-display text-2xl font-semibold">{c.name}</h2>
                      <p className="text-sm italic mt-0.5" style={{ color: c.accent }}>{c.tagline}</p>
                      <p className="mt-3 text-sm text-navy-soft/90 leading-relaxed line-clamp-3">{c.description}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-[0.14em] text-navy group-hover:gap-3 transition-all duration-300">
                        Explore Collection <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
        </div>
      </section>
    </div>
  );
}
