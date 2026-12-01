import { useState } from 'react';
import { Info } from 'lucide-react';
import type { Collection, Product } from '@/lib/catalog';
import { categoryLabel, formatPrice } from '@/lib/catalog';
import ProductImage from './ProductImage';
import { Flower } from './Decor';

export default function ProductCard({
  product,
  collection,
  index = 0,
  onOpen,
}: {
  product: Product;
  collection?: Collection;
  index?: number;
  onOpen: (product: Product) => void;
}) {
  return (
    <article
      className="group cursor-pointer card-soft overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-lift"
      onClick={() => onOpen(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(product);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
      style={{ transitionDelay: `${(index % 4) * 40}ms` }}
    >
      <div
        className="relative aspect-[5/4] overflow-hidden"
        style={{ background: `linear-gradient(160deg, ${collection?.bg ?? '#FFF9F5'} 0%, ${collection?.accent ?? '#F5DDE8'}33 100%)` }}
      >
        <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
          <ProductImage product={product} className="w-full h-full" />
        </div>
        <Flower className="absolute top-3 right-3 w-5 h-5 text-white/70 transition-all duration-500 group-hover:rotate-45 group-hover:scale-125" />
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-navy text-[11px] tracking-[0.14em] uppercase font-medium shadow-card">
            {product.badge}
          </span>
        )}
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-navy/85 text-cream text-xs font-medium opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
          View details
        </span>
      </div>

      <div className="p-5">
        <p className="eyebrow mb-1" style={collection ? { color: collection.accent } : undefined}>
          {collection?.name ?? 'Flower Knows'}
        </p>
        <h3 className="font-display text-xl font-semibold leading-snug">{product.name}</h3>
        <p className="mt-1.5 text-sm text-navy-soft/85 leading-relaxed line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.12em] text-navy-soft/70">{categoryLabel(product.category)}</span>
          <span className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-semibold">{formatPrice(product.price)}</span>
            {!product.price_verified && <Info className="w-3.5 h-3.5 text-navy-soft/50" aria-label="Illustrative price" />}
          </span>
        </div>
      </div>
    </article>
  );
}
