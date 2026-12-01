import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { categoryLabel, formatPrice } from '@/lib/catalog';
import { ProductArt } from './ProductArt';
import { Flower, Pearl } from './Decor';

export default function ProductModal({
  product,
  collectionName,
  collectionAccent,
  onClose,
}: {
  product: Product;
  collectionName: string;
  collectionAccent?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="absolute inset-0 bg-navy/45 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] sm:rounded-[2rem] bg-white shadow-lift animate-fade-up">
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 shadow-card flex items-center justify-center transition-transform duration-300 hover:rotate-90"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid sm:grid-cols-2">
          <div
            className="relative flex items-center justify-center p-10 overflow-hidden"
            style={{ background: `linear-gradient(160deg, #FFF9F5 0%, ${collectionAccent ?? '#F5DDE8'}55 100%)` }}
          >
            <Flower className="absolute top-5 left-5 w-8 h-8 text-white/60 animate-float-y" />
            <Pearl className="absolute bottom-6 right-6 w-4 h-4 animate-float-slow" />
            <div className="w-full max-w-[260px] transition-transform duration-700 hover:scale-105">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full max-h-[320px] object-contain drop-shadow-xl"
                />
              ) : (
                <ProductArt product={product} className="w-full drop-shadow-xl" />
              )}
            </div>
          </div>

          <div className="p-8 sm:p-10 flex flex-col">
            <p className="eyebrow mb-2" style={collectionAccent ? { color: collectionAccent } : undefined}>
              {collectionName}
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight">{product.name}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-blush-soft/70 text-navy text-xs tracking-wide uppercase font-medium">
                {categoryLabel(product.category)}
              </span>
              {product.badge && (
                <span className="px-3 py-1 rounded-full bg-lavender-soft text-navy text-xs tracking-wide uppercase font-medium">
                  {product.badge}
                </span>
              )}
            </div>

            <p className="mt-5 text-navy-soft text-[15px] leading-relaxed">{product.description}</p>
            <p className="mt-3 text-navy-soft/80 text-sm leading-relaxed">{product.details}</p>

            <div className="mt-auto pt-7">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold">{formatPrice(product.price)}</span>
                {!product.price_verified && (
                  <span className="text-xs text-navy-soft/70">illustrative price</span>
                )}
              </div>
              <button
                onClick={onClose}
                className="btn-primary mt-5 w-full justify-center"
              >
                Back to Catalog
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
