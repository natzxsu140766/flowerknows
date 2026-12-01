import { useMemo, useState } from 'react';
import { Search, PackageSearch, Info } from 'lucide-react';
import type { Collection, Product } from '@/lib/catalog';
import { CATEGORIES } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';
import ProductModal from '@/components/ProductModal';
import { Reveal } from '@/components/Reveal';
import { FloatingDecor } from '@/components/Decor';

export default function Products({
  collections,
  products,
  loading,
}: {
  collections: Collection[];
  products: Product[];
  loading: boolean;
}) {
  const [category, setCategory] = useState('all');
  const [collectionFilter, setCollectionFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (collectionFilter === 'all' || p.collection_id === collectionFilter) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (collections.find((c) => c.id === p.collection_id)?.name.toLowerCase().includes(q) ?? false))
    );
  }, [products, category, collectionFilter, query, collections]);

  const collectionById = useMemo(() => new Map(collections.map((c) => [c.id, c])), [collections]);

  return (
    <div className="pt-32 pb-24">
      <section className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <FloatingDecor className="opacity-60" />
        <Reveal className="relative text-center max-w-2xl mx-auto">
          <p className="eyebrow">The full treasure chest</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">Products</h1>
          <p className="mt-5 text-navy-soft text-lg leading-relaxed">
            Browse every product across all collections. Filter by category, search by name, and
            click any treasure to see its story.
          </p>
        </Reveal>

        {/* Search + filters */}
        <Reveal delay={120} className="relative mt-12">
          <div className="card-soft p-5 sm:p-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-navy-soft/60" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products by name, collection or description..."
                className="w-full pl-11 pr-4 py-3.5 rounded-full bg-cream border border-navy/10 focus:outline-none focus:ring-2 focus:ring-lavender-deep/50 text-sm transition-all"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm transition-all duration-300 border ${
                    category === cat.id
                      ? 'bg-navy text-cream border-navy shadow-soft'
                      : 'bg-cream text-navy-soft border-navy/10 hover:border-navy/40 hover:-translate-y-0.5'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-[0.16em] text-navy-soft/60 mr-1">Collection:</span>
              <button
                onClick={() => setCollectionFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs transition-all duration-300 border ${
                  collectionFilter === 'all'
                    ? 'bg-blush-deep/30 text-navy border-blush-deep'
                    : 'bg-white text-navy-soft border-navy/10 hover:border-navy/30'
                }`}
              >
                All
              </button>
              {collections.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCollectionFilter(c.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs transition-all duration-300 border ${
                    collectionFilter === c.id
                      ? 'text-navy border-transparent shadow-soft'
                      : 'bg-white text-navy-soft border-navy/10 hover:border-navy/30'
                  }`}
                  style={collectionFilter === c.id ? { background: `${c.accent}33` } : undefined}
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: c.accent }} />
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Results */}
        <p className="mt-8 text-sm text-navy-soft/70">
          {loading ? 'Loading treasures...' : `${filtered.length} ${filtered.length === 1 ? 'product' : 'products'} found`}
        </p>

        {loading ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-white/60 shadow-card h-96 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <PackageSearch className="w-14 h-14 mx-auto text-lavender-deep" />
            <h2 className="mt-5 font-display text-3xl font-semibold">Nothing blooms here yet</h2>
            <p className="mt-2 text-navy-soft">Try a different search or clear your filters.</p>
            <button
              onClick={() => {
                setCategory('all');
                setCollectionFilter('all');
                setQuery('');
              }}
              className="btn-outline mt-7"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 80}>
                <ProductCard
                  product={p}
                  collection={collectionById.get(p.collection_id)}
                  index={i}
                  onOpen={setSelected}
                />
              </Reveal>
            ))}
          </div>
        )}

        <Reveal className="mt-12 flex items-start gap-2.5 text-sm text-navy-soft/75 bg-white/70 border border-navy/10 rounded-2xl p-4">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-lavender-deep" />
          <p>
            All prices in this catalog are <strong>illustrative</strong> concept values for demonstration
            purposes only — they are not verified retail prices and no purchases can be made here.
          </p>
        </Reveal>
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
