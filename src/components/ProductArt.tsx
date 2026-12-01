import type { Product } from '@/lib/catalog';

const THEME: Record<string, { deep: string; mid: string; light: string; metal: string }> = {
  strawberry: { deep: '#E86A8A', mid: '#F4A7BB', light: '#FDEFF3', metal: '#E5C878' },
  swan: { deep: '#C9A9C7', mid: '#E2CBE0', light: '#FBF5FA', metal: '#D9C89E' },
  mermaid: { deep: '#6FA8C9', mid: '#A7CBDE', light: '#EDF5FA', metal: '#BFD8E4' },
  angel: { deep: '#E8C98F', mid: '#F2DDB8', light: '#FFF9F0', metal: '#E5C878' },
  unicorn: { deep: '#B9A9E0', mid: '#D3C7EE', light: '#F5F2FB', metal: '#E5C878' },
  butterfly: { deep: '#8FB8D8', mid: '#BCD5E8', light: '#F0F6FB', metal: '#E5C878' },
};

function CaseBase({ children, gid }: { children: React.ReactNode; gid: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${gid}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="rgba(38,59,89,0.10)" />
        </linearGradient>
        <linearGradient id={`${gid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0DDA8" />
          <stop offset="50%" stopColor="#D8B45E" />
          <stop offset="100%" stopColor="#B8923E" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="196" rx="62" ry="10" fill="rgba(38,59,89,0.10)" />
      {children}
    </>
  );
}

function Lipstick({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <rect x="76" y="92" width="48" height="98" rx="14" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <rect x="76" y="92" width="48" height="30" rx="14" fill={c.light} stroke={c.mid} strokeWidth="1.5" />
      <rect x="88" y="52" width="24" height="46" rx="8" fill={c.deep} />
      <path d="M88 60 Q100 46 112 60 L112 66 Q100 56 88 66 Z" fill={c.mid} />
      <rect x="76" y="122" width="48" height="6" fill={`url(#${gid}-gold)`} opacity="0.9" />
      <circle cx="100" cy="178" r="4" fill={`url(#${gid}-gold)`} />
      <path d="M84 104 Q100 96 116 104" stroke={`url(#${gid}-gold)`} strokeWidth="1.5" fill="none" />
    </CaseBase>
  );
}

function LipGloss({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <rect x="82" y="70" width="36" height="120" rx="12" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <rect x="88" y="96" width="24" height="84" rx="8" fill={c.mid} opacity="0.55" />
      <rect x="88" y="104" width="24" height="40" rx="8" fill={c.deep} opacity="0.8" />
      <rect x="82" y="54" width="36" height="24" rx="8" fill={`url(#${gid}-gold)`} />
      <circle cx="100" cy="66" r="4" fill={c.light} />
      <ellipse cx="94" cy="120" rx="4" ry="12" fill="white" opacity="0.6" />
    </CaseBase>
  );
}

function Blush({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <circle cx="100" cy="120" r="62" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <circle cx="100" cy="118" r="50" fill={c.mid} opacity="0.6" />
      <circle cx="100" cy="118" r="50" fill="none" stroke={`url(#${gid}-gold)`} strokeWidth="1.5" />
      <path d="M70 128 Q100 88 130 128 Q100 148 70 128Z" fill={c.deep} opacity="0.75" />
      <circle cx="100" cy="118" r="10" fill="white" opacity="0.7" />
      <circle cx="100" cy="118" r="5" fill={c.deep} />
    </CaseBase>
  );
}

function Eyeshadow({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  const shades = [c.light, c.mid, c.deep, c.metal, c.mid, c.light, c.deep, c.mid];
  return (
    <CaseBase gid={gid}>
      <rect x="34" y="70" width="132" height="104" rx="16" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <rect x="34" y="70" width="132" height="26" rx="16" fill={c.light} stroke={c.mid} strokeWidth="1.5" />
      {shades.map((s, i) => (
        <circle key={i} cx={54 + (i % 4) * 31} cy={122 + Math.floor(i / 4) * 30} r="11" fill={s} stroke="white" strokeWidth="1.5" />
      ))}
      <circle cx="100" cy="83" r="4" fill={`url(#${gid}-gold)`} />
    </CaseBase>
  );
}

function Highlighter({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <circle cx="100" cy="120" r="62" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <circle cx="100" cy="118" r="50" fill="white" />
      <path d="M100 78 C130 92 130 140 100 158 C70 140 70 92 100 78Z" fill={c.mid} opacity="0.9" />
      <path d="M100 88 C122 100 122 138 100 150 C78 138 78 100 100 88Z" fill={c.light} />
      <path d="M60 120 Q100 78 140 120" stroke={`url(#${gid}-gold)`} strokeWidth="1.5" fill="none" />
      <circle cx="100" cy="118" r="6" fill={`url(#${gid}-gold)`} opacity="0.85" />
    </CaseBase>
  );
}

function Powder({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <ellipse cx="100" cy="150" rx="60" ry="24" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <ellipse cx="100" cy="138" rx="60" ry="26" fill={c.light} stroke={c.mid} strokeWidth="1.5" />
      <ellipse cx="100" cy="134" rx="46" ry="18" fill="white" />
      <path d="M70 128 Q100 108 130 128" stroke={c.mid} strokeWidth="1.2" fill="none" opacity="0.7" />
      <path d="M74 136 Q100 118 126 136" stroke={c.mid} strokeWidth="1.2" fill="none" opacity="0.5" />
      <circle cx="100" cy="108" r="7" fill={`url(#${gid}-gold)`} />
      <circle cx="100" cy="108" r="3" fill={c.light} />
    </CaseBase>
  );
}

function Accessories({ c, gid }: { c: typeof THEME[string]; gid: string }) {
  return (
    <CaseBase gid={gid}>
      <rect x="64" y="76" width="72" height="112" rx="16" fill={`url(#${gid}-body)`} stroke={c.mid} strokeWidth="1.5" />
      <path d="M64 92 Q100 76 136 92" stroke={`url(#${gid}-gold)`} strokeWidth="1.5" fill="none" />
      <path d="M84 130 C92 112 108 112 116 130 C108 138 92 138 84 130Z" fill={c.deep} opacity="0.85" />
      <circle cx="100" cy="158" r="10" fill={c.mid} opacity="0.7" />
      <circle cx="100" cy="158" r="5" fill={c.light} />
      <rect x="94" y="160" width="12" height="20" rx="4" fill={`url(#${gid}-gold)`} opacity="0.85" />
    </CaseBase>
  );
}

const RENDERERS: Record<string, (p: { c: typeof THEME[string]; gid: string }) => React.ReactElement> = {
  lipstick: Lipstick,
  'lip-gloss': LipGloss,
  blush: Blush,
  eyeshadow: Eyeshadow,
  highlighter: Highlighter,
  powder: Powder,
  accessories: Accessories,
};

export function ProductArt({ product, className = '' }: { product: Product; className?: string }) {
  const c = THEME[product.collection_id] ?? THEME.unicorn;
  const gid = `pa-${product.id}`;
  const Renderer = RENDERERS[product.category] ?? Accessories;
  return (
    <svg viewBox="0 0 200 210" className={className} role="img" aria-label={product.name}>
      <circle cx="100" cy="105" r="96" fill={c.light} />
      <circle cx="100" cy="105" r="96" fill="none" stroke={c.mid} strokeWidth="1" opacity="0.5" />
      <Renderer c={c} gid={gid} />
    </svg>
  );
}

export function CollectionArt({ theme, className = '' }: { theme: string; className?: string }) {
  const c = THEME[theme] ?? THEME.unicorn;
  const gid = `ca-${theme}`;
  return (
    <svg viewBox="0 0 400 300" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label={theme}>
      <defs>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.deep} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gid}-bg)`} />
      {[...Array(14)].map((_, i) => (
        <circle
          key={i}
          cx={(i * 137 + 40) % 400}
          cy={(i * 89 + 30) % 300}
          r={2 + (i % 4)}
          fill="white"
          opacity={0.25 + (i % 3) * 0.12}
        />
      ))}
      {theme === 'mermaid' && (
        <path d="M0 220 Q60 190 120 220 T240 220 T360 220 T480 220" stroke="white" strokeWidth="2" fill="none" opacity="0.4" />
      )}
      {theme === 'swan' && (
        <path d="M120 200 C150 130 250 130 280 200 C250 240 150 240 120 200Z" fill="white" opacity="0.5" />
      )}
      {theme === 'strawberry' && (
        <g opacity="0.55">
          {[110, 200, 290].map((x, i) => (
            <path key={x} d={`M${x} ${150 + i * 8} C${x - 26} ${126 + i * 8} ${x - 26} ${186 + i * 8} ${x} ${192 + i * 8} C${x + 26} ${186 + i * 8} ${x + 26} ${126 + i * 8} ${x} ${150 + i * 8}Z`} fill="white" />
          ))}
        </g>
      )}
      {theme === 'angel' && (
        <path d="M120 190 Q200 110 280 190 Q200 240 120 190Z" fill="white" opacity="0.55" />
      )}
      {(theme === 'unicorn' || theme === 'butterfly') && (
        <g fill="white" opacity="0.6">
          <path d="M170 160 C150 120 110 120 118 150 C124 172 158 172 170 160Z" />
          <path d="M190 160 C210 120 250 120 242 150 C236 172 202 172 190 160Z" />
        </g>
      )}
      <circle cx="200" cy="150" r="46" fill="white" opacity="0.85" />
      <circle cx="200" cy="150" r="46" fill="none" stroke={c.deep} strokeWidth="1.5" opacity="0.4" />
      <circle cx="200" cy="150" r="30" fill={c.deep} opacity="0.65" />
      <circle cx="200" cy="150" r="12" fill="white" opacity="0.9" />
    </svg>
  );
}
