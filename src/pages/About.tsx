import { Link } from 'react-router-dom';
import { ArrowRight, Flower2, Heart, Palette, BookOpen, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { FloatingDecor, PearlString, RibbonBow, Butterfly } from '@/components/Decor';

const VALUES = [
  {
    icon: Palette,
    title: 'Themed Artistry',
    text: 'Each collection is a complete visual world — palette, packaging and texture designed around one fairy tale.',
  },
  {
    icon: Heart,
    title: 'Collectible Beauty',
    text: 'Products are made to be kept and admired: embossed cases, ribbon details and hand-drawn illustrations.',
  },
  {
    icon: BookOpen,
    title: 'Stories, Not SKUs',
    text: 'Instead of endless lists, the catalog invites you to browse by narrative — swans, cherubs, mermaids.',
  },
];

export default function About() {
  return (
    <div className="pt-32 pb-24">
      {/* Intro */}
      <section className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <FloatingDecor className="opacity-60" />
        <Reveal className="relative">
          <p className="eyebrow">About this project</p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold">
            A Love Letter to Flower Knows
          </h1>
          <p className="mt-6 text-navy-soft text-lg leading-relaxed">
            Flower Knows is a Chinese beauty brand known for turning cosmetics into fairy-tale objects —
            baroque cherubs, strawberry cameos, ballerina swans and moonlit mermaids, each series a
            complete aesthetic universe.
          </p>
          <p className="mt-4 text-navy-soft leading-relaxed">
            This website is an <strong>independent catalog concept</strong> built by fans of that
            aesthetic. It is not the official store: its purpose is to gather the brand's themed worlds
            into one beautiful, easy-to-explore place — so discovering a lipstick feels like leafing
            through an illustrated storybook.
          </p>
        </Reveal>
      </section>

      {/* Values */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 mt-24">
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 120}>
              <div className="card-soft p-8 h-full transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blush-soft to-lavender-soft flex items-center justify-center">
                  <v.icon className="w-5.5 h-5.5 text-navy" strokeWidth={1.5} />
                </span>
                <h2 className="mt-5 font-display text-2xl font-semibold">{v.title}</h2>
                <p className="mt-3 text-navy-soft text-[15px] leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visual identity band */}
      <section className="relative mt-28 py-24 overflow-hidden bg-gradient-to-br from-blush-soft/60 via-lavender-soft/50 to-sky-mist/70">
        <Butterfly className="absolute top-14 left-[8%] w-12 text-navy/20 animate-float-y" />
        <RibbonBow className="absolute bottom-12 right-[7%] w-16 text-navy/15 animate-float-slow" />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <p className="eyebrow">Visual identity</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold">Soft, Dreamy, Precious</h2>
            <p className="mt-5 text-navy-soft leading-relaxed max-w-2xl mx-auto">
              The catalog's own design borrows the brand's language: a pastel palette of sky blue, blush
              pink and lavender; pearls, ribbons and butterflies as quiet ornaments; and generous
              whitespace that lets each product feel like a jewel on velvet.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                { c: '#B9D9ED', n: 'Sky Blue' },
                { c: '#F5DDE8', n: 'Light Pink' },
                { c: '#DCD4F0', n: 'Lavender' },
                { c: '#263B59', n: 'Deep Navy' },
                { c: '#FFF9F5', n: 'Pale Cream' },
              ].map((s) => (
                <div key={s.n} className="flex items-center gap-2 bg-white/80 rounded-full pl-2 pr-4 py-2 shadow-card">
                  <span className="w-6 h-6 rounded-full ring-2 ring-white" style={{ background: s.c }} />
                  <span className="text-xs font-medium tracking-wide">{s.n}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Purpose + disclaimer */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 mt-28">
        <Reveal>
          <div className="card-soft p-8 sm:p-12 text-center relative overflow-hidden">
            <PearlString className="absolute top-0 left-1/2 -translate-x-1/2 w-72" />
            <Sparkles className="w-8 h-8 mx-auto text-lavender-deep" />
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold">Why This Catalog Exists</h2>
            <p className="mt-5 text-navy-soft leading-relaxed">
              Product discovery should be as delightful as the products themselves. By organizing
              everything by collection and category — with search, filters and rich detail views — this
              project makes exploring the Flower Knows universe simple and joyful. All product names and
              designs belong to their respective brand; prices shown are illustrative only.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/collections" className="btn-primary">
                Explore Collections <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="btn-outline">
                Browse Products
              </Link>
            </div>
            <Flower2 className="w-6 h-6 mx-auto mt-10 text-blush-deep/60" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
