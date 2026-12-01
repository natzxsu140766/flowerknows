import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import Home from '@/pages/Home';
import Collections from '@/pages/Collections';
import CollectionDetail from '@/pages/CollectionDetail';
import Products from '@/pages/Products';
import About from '@/pages/About';
import { useCatalog } from '@/lib/useCatalog';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function Shell() {
  const { collections, products, loading, error } = useCatalog();
  const location = useLocation();

  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Flower Knows — Discover the Magic of Beauty',
      '/collections': 'Collections — Flower Knows Catalog',
      '/products': 'Products — Flower Knows Catalog',
      '/about': 'About — Flower Knows Catalog',
    };
    document.title = titles[location.pathname] ?? 'Flower Knows Catalog';
  }, [location.pathname]);

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-4xl font-semibold">The garden is momentarily closed</p>
        <p className="mt-3 text-navy-soft">We could not load the catalog. Please try again shortly.</p>
        <button onClick={() => window.location.reload()} className="btn-primary mt-8">Refresh</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home collections={collections} products={products} loading={loading} />} />
          <Route path="/collections" element={<Collections collections={collections} products={products} loading={loading} />} />
          <Route path="/collections/:id" element={<CollectionDetail collections={collections} products={products} loading={loading} />} />
          <Route path="/products" element={<Products collections={collections} products={products} loading={loading} />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <div className="pt-48 pb-32 text-center px-5">
                <p className="font-display text-6xl font-semibold">404</p>
                <p className="mt-4 text-navy-soft">This petal has drifted away. Let's guide you back.</p>
                <a href="/" className="btn-primary mt-8 inline-flex">Return Home</a>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Shell />
    </BrowserRouter>
  );
}
