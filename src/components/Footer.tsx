import { Link } from 'react-router-dom';
import { Flower2, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { PearlString } from './Decor';

export default function Footer() {
  return (
    <footer className="relative bg-navy text-cream mt-0 overflow-hidden">
      <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
        <PearlString className="w-72 max-w-full" />
      </div>
      <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-blush-deep/10 blur-3xl" />
      <div className="absolute -left-16 top-1/3 w-56 h-56 rounded-full bg-lavender-deep/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <span className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-soft to-lavender-soft flex items-center justify-center">
                <Flower2 className="w-5 h-5 text-navy" strokeWidth={1.5} />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[0.18em] uppercase">Flower Knows</span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed max-w-sm">
              An independent catalog concept celebrating the dreamlike world of Flower Knows cosmetics.
              Explore themed collections, discover products, and find your favorite beauty treasures in one
              enchanting place.
            </p>
            <div className="flex gap-3 mt-6">
              {[Instagram, Youtube, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={['Instagram', 'YouTube', 'Email'][i]}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-blush-deep/40 hover:-translate-y-0.5"
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-sm tracking-[0.22em] uppercase text-cream/60 mb-4 font-medium">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link className="text-cream/85 hover:text-blush-soft transition-colors" to="/">Home</Link></li>
              <li><Link className="text-cream/85 hover:text-blush-soft transition-colors" to="/collections">Collections</Link></li>
              <li><Link className="text-cream/85 hover:text-blush-soft transition-colors" to="/products">Products</Link></li>
              <li><Link className="text-cream/85 hover:text-blush-soft transition-colors" to="/about">About the Project</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm tracking-[0.22em] uppercase text-cream/60 mb-4 font-medium">Categories</h3>
            <ul className="space-y-2.5 text-sm">
              {['Lipstick', 'Lip Gloss', 'Blush', 'Eyeshadow Palettes', 'Highlighter', 'Powder'].map((c) => (
                <li key={c}>
                  <Link className="text-cream/85 hover:text-blush-soft transition-colors" to={`/products?category=${c.toLowerCase().replace(/\s+/g, '-')}`}>
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>Flower Knows Catalog — an independent fan-made concept. All product names belong to their respective brand.</p>
          <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Curated with love, {new Date().getFullYear()}</p>
        </div>
      </div>
      <div className="sr-only"><Mail className="hidden" /></div>
    </footer>
  );
}
