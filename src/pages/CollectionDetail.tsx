import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Search, PackageSearch } from 'lucide-react';
import type { Collection, Product } from '@/lib/catalog';
import { CATEGORIES } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Reveal } from '@/components/Reveal';
import { CollectionArt } from '@/components/ProductArt';
import { FloatingDecor, PearlString } from '@/components/Decor';

export default function CollectionDetail({
  collections,
  products,
  loading,
}: {
  collections: Collection[];
  products: Product[];
  loading: boolean;
}) {
  const { id } = useParams<{ id: string }>();
  const [selected, setSelected] = useState<Product | null>(null);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const collection = collections.find((c) => c.id === id);

  useEffect(() => {
    setCategory('all');
    setQuery('');
  }, [id]);

  const filtered = useMemo(() => {
    if (!collection) return [];
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        p.collection_id === collection.id &&
        (category === 'all' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );
  }, [collection, products, category, query]);

  if (!loading && !collection) {
    return (
      <div className="pt-48 pb-32 text-center px-5">
        <PackageSearch className="w-14 h-14 mx-auto text-lavender-deep" />
        <h1 className="mt-5 font-display text-4xl font-semibold">Collection not found</h1>
        <p className="mt-3 text-navy-soft">The collection you are looking for does not exist in this catalog.</p>
        <Link to="/collections" className="btn-primary mt-8">
          <ArrowLeft className="w-4 h-4" /> Back to Collections
        </Link>
      </div>
    );
  }

  const usedCategories = CATEGORIES.filter(
    (cat) => cat.id === 'all' || products.some((p) => p.collection_id === id && p.category === cat.id)
  );

  return (
    <div className="pb-24">
      {/* Banner */}
      <section className="relative pt-32 pb-14 overflow-hidden">
        {collection && (
          <>
            <div className="absolute inset-0 opacity-90">
              <CollectionArt theme={collection.theme} className="w-full h-full" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/40 to-cream" />
          </>
        )}
        <div className="absolute bottom-4 inset-x-0 flex justify-center opacity-70">
          <PearlString className="w-80 max-w-full" />
        </div>

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-sm text-navy-soft hover:text-navy transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> All Collections
          </Link>
          {collection ? (
            <>
              <p className="eyebrow animate-fade-up" style={{ color: collection.accent }}>
                {collection.tagline}
              </p>
              <h1 className="mt-2 font-display text-5xl sm:text-6xl font-semibold animate-fade-up" style={{ animationDelay: '120ms' }}>
                {collection.name}
              </h1>
              <p className="mt-5 max-w-2xl text-navy-soft text-lg leading-relaxed animate-fade-up" style={{ animationDelay: '240ms' }}>
                {collection.description}
              </p>
            </>
          ) : (
            <div className="h-40" />
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between mb-10">
          <div className="flex flex-wrap gap-2">
            {usedCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 border ${
                  category === cat.id
                    ? 'bg-navy text-cream border-navy shadow-soft'
                    : 'bg-white/70 text-navy-soft border-navy/15 hover:border-navy/40 hover:-translate-y-0.5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="relative lg:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-soft/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search in this collection..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/80 border border-navy/15 focus:outline-none focus:ring-2 focus:ring-lavender-deep/50 text-sm transition-all"
            />
          </div>
        </Reveal>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-white/60 shadow-card h-96 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <PackageSearch className="w-12 h-12 mx-auto text-lavender-deep" />
            <p className="mt-4 text-navy-soft">No products match your filters here.</p>
            <button
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="btn-outline mt-6"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 100}>
                <ProductCard product={p} collection={collection} index={i} onOpen={setSelected} />
              </Reveal>
            ))}
          </div>
        )}

        {/* Other collections */}
        {collections.length > 1 && (
          <Reveal className="mt-24">
            <h2 className="font-display text-3xl font-semibold text-center">Continue Exploring</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {collections
                .filter((c) => c.id !== id)
                .map((c) => (
                  <Link
                    key={c.id}
                    to={`/collections/${c.id}`}
                    className="group flex items-center gap-2 px-5 py-2.5 rounded-full bg-white shadow-card border border-navy/10 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft"
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.accent }} />
                    {c.name}
                    <ChevronRight className="w-3.5 h-3.5 text-navy-soft/60 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                ))}
            </div>
          </Reveal>
        )}
      </section>

      {selected && collection && (
        <ProductModal
          product={selected}
          collectionName={collection.name}
          collectionAccent={collection.accent}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
