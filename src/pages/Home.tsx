import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, ChevronRight } from 'lucide-react';
import type { Collection, Product } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Reveal } from '@/components/Reveal';
import { CollectionArt } from '@/components/ProductArt';
import { FloatingDecor, Flower, Butterfly, PearlString, RibbonBow } from '@/components/Decor';

export default function Home({
  collections,
  products,
  loading,
}: {
  collections: Collection[];
  products: Product[];
  loading: boolean;
}) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<Product | null>(null);

  const featured = collections.filter((c) => c.featured).slice(0, 4);
  const popular = products.filter((p) => p.popular).slice(0, 4);
  const collectionById = new Map(collections.map((c) => [c.id, c]));

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center bg-hero-gradient overflow-hidden">
        <FloatingDecor />
        <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-white/40 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[420px] h-[420px] rounded-full bg-blush-soft/50 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-28 grid lg:grid-cols-2 gap-16 items-center w-full">
          <div className="text-center lg:text-left">
            <p className="eyebrow animate-fade-up" style={{ animationDelay: '100ms' }}>
              An independent cosmetics catalog
            </p>
            <h1
              className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] animate-fade-up"
              style={{ animationDelay: '250ms' }}
            >
              Discover the Magic
              <span className="block italic text-shimmer animate-shimmer bg-[length:200%_100%]">of Beauty</span>
            </h1>
            <p
              className="mt-6 text-navy-soft text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fade-up"
              style={{ animationDelay: '420ms' }}
            >
              Step into the dreamlike world of Flower Knows — a curated space where every themed
              collection tells a story. Explore beloved series like Strawberry Rococo, Swan Ballet and
              Moonlight Mermaid, all blooming in one enchanting place.
            </p>
            <div
              className="mt-9 flex flex-wrap gap-4 justify-center lg:justify-start animate-fade-up"
              style={{ animationDelay: '580ms' }}
            >
              <Link to="/collections" className="btn-primary">
                Explore Collections <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="btn-outline">
                Browse Products
              </Link>
            </div>

            <div
              className="mt-12 flex items-center gap-8 justify-center lg:justify-start animate-fade-up"
              style={{ animationDelay: '720ms' }}
            >
              {[
                { n: '6', l: 'Collections' },
                { n: `${products.length || '—'}`, l: 'Products' },
                { n: '7', l: 'Categories' },
              ].map((s) => (
                <div key={s.l} className="text-center lg:text-left">
                  <p className="font-display text-3xl font-semibold">{s.n}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-navy-soft/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '400ms' }}>
            <div className="relative mx-auto w-[420px] h-[420px]">
              <div className="absolute inset-0 rounded-full bg-white/50 backdrop-blur-sm shadow-lift" />
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-blush-soft via-lavender-soft to-sky-mist opacity-80 animate-spin-slow" />
              {featured.slice(0, 3).map((c, i) => (
                <Link
                  key={c.id}
                  to={`/collections/${c.id}`}
                  className={`absolute w-36 h-36 rounded-3xl overflow-hidden shadow-lift ring-4 ring-white/80 transition-all duration-500 hover:scale-110 hover:z-10 ${
                    i === 0 ? 'top-2 left-4 -rotate-6' : i === 1 ? 'top-28 right-0 rotate-3' : 'bottom-2 left-24 rotate-6'
                  }`}
                >
                  <CollectionArt theme={c.theme} className="w-full h-full" />
                </Link>
              ))}
              <RibbonBow className="absolute -top-6 right-10 w-16 text-blush-deep/60 animate-float-y" />
              <Butterfly className="absolute bottom-8 -left-6 w-14 text-lavender-deep/60 animate-float-slow" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <PearlString className="w-full max-w-4xl mx-auto opacity-80" />
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="py-24 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="eyebrow flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" /> Handpicked worlds
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold">Featured Collections</h2>
            <p className="mt-4 text-navy-soft leading-relaxed">
              Each series is a miniature universe — with its own palette, packaging fairy tale and mood.
              Choose the world that feels most like you.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? [...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-3xl bg-white/60 shadow-card h-80 animate-pulse" />
                ))
              : featured.map((c, i) => (
                  <Reveal key={c.id} delay={i * 110}>
                    <Link
                      to={`/collections/${c.id}`}
                      className="group relative block rounded-3xl overflow-hidden shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
                    >
                      <div className="aspect-[3/4]">
                        <CollectionArt theme={c.theme} className="w-full h-full transition-transform duration-700 group-hover:scale-110" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                      <div className="absolute bottom-0 p-6 text-cream">
                        <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                        <p className="text-sm text-cream/80 italic">{c.tagline}</p>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] opacity-0 -translate-x-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0">
                          Explore <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
          </div>

          <Reveal className="text-center mt-12">
            <Link to="/collections" className="btn-outline">
              View All Collections <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* POPULAR PRODUCTS */}
      <section className="py-24 sm:py-28 bg-gradient-to-b from-white to-blush-soft/30 relative overflow-hidden">
        <Flower className="absolute top-16 left-[4%] w-12 h-12 text-blush-deep/25 animate-float-slow" />
        <Flower className="absolute bottom-24 right-[5%] w-10 h-10 text-lavender-deep/25 animate-float-y" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Loved by many</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold">Popular Products</h2>
            </div>
            <Link to="/products" className="btn-outline self-start sm:self-auto">
              All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? [...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-3xl bg-white/60 shadow-card h-96 animate-pulse" />
                ))
              : popular.map((p, i) => (
                  <Reveal key={p.id} delay={i * 100}>
                    <ProductCard
                      product={p}
                      collection={collectionById.get(p.collection_id)}
                      index={i}
                      onOpen={setSelected}
                    />
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-lavender-soft/50 via-cream to-sky-mist/60" />
        <FloatingDecor className="opacity-60" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold">
              Where Beauty Meets Fairy Tale
            </h2>
            <p className="mt-6 text-navy-soft text-lg leading-relaxed max-w-2xl mx-auto">
              Flower Knows turns cosmetics into collectible art — baroque cherubs, moonlit mermaids and
              ballerina swans adorn every case. This independent catalog brings those worlds together so
              you can wander through them all in one place.
            </p>
            <Link to="/about" className="btn-primary mt-9">
              Read Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {selected && (
        <ProductModal
          product={selected}
          collectionName={collectionById.get(selected.collection_id)?.name ?? 'Flower Knows'}
          collectionAccent={collectionById.get(selected.collection_id)?.accent}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
