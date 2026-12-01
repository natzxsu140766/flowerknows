import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Flower2, Menu, X } from 'lucide-react';
import { PearlString } from './Decor';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'Collections' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/90 backdrop-blur-xl shadow-card py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" aria-label="Flower Knows home">
          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-blush-soft to-lavender-soft flex items-center justify-center shadow-card transition-transform duration-500 group-hover:rotate-45">
            <Flower2 className="w-5 h-5 text-navy" strokeWidth={1.5} />
          </span>
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] uppercase">
            Flower Knows
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative text-sm tracking-[0.16em] uppercase transition-colors duration-300 hover:text-navy ${
                  isActive ? 'text-navy font-medium' : 'text-navy-soft/80 font-normal'
                } group`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-navy transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden w-11 h-11 rounded-full bg-white/80 shadow-card flex items-center justify-center"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-0 top-0 bg-hero-gradient z-40 flex flex-col animate-fade-in">
          <div className="h-20" />
          <nav className="flex-1 flex flex-col items-center justify-center gap-8">
            {LINKS.map((l, i) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `font-display text-4xl transition-colors ${isActive ? 'text-navy font-semibold' : 'text-navy-soft'}`
                }
                style={{ animation: `fadeUp 0.6s ease-out ${i * 90}ms both` }}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="pb-12 flex justify-center opacity-70">
            <PearlString className="w-56" />
          </div>
        </div>
      )}
    </header>
  );
}
