import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { Collection, Product } from './catalog';

export function useCatalog() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [colRes, prodRes] = await Promise.all([
          supabase.from('collections').select('*').order('sort_order'),
          supabase.from('products').select('*').order('sort_order'),
        ]);
        if (cancelled) return;
        if (colRes.error) throw colRes.error;
        if (prodRes.error) throw prodRes.error;
        setCollections(colRes.data ?? []);
        setProducts(prodRes.data ?? []);
        setError(null);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Failed to load catalog');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { collections, products, loading, error };
}

export function productImageSeed(p: Product): string {
  return `${p.collection_id}-${p.category}-${p.id}`;
}
