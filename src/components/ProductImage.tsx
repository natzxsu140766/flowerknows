import { useState } from 'react';
import type { Product } from '@/lib/catalog';
import { ProductArt } from './ProductArt';

/**
 * Renders the product's real photo when available; if the photo is missing
 * or fails to load, falls back to the collection-themed SVG illustration so
 * a broken image icon never appears.
 */
export default function ProductImage({
  product,
  className = '',
}: {
  product: Product;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!product.image_url || failed) {
    return <ProductArt product={product} className={className} />;
  }

  return (
    <img
      src={product.image_url}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${className} object-contain p-4 transition-transform duration-500 group-hover:scale-105`}
    />
  );
}
