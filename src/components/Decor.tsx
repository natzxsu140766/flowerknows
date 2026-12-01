import { Flower2, Sparkles } from 'lucide-react';

export function Flower({ className = '', petal = 'currentColor' }: { className?: string; petal?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="32"
          cy="16"
          rx="8"
          ry="14"
          fill={petal}
          transform={`rotate(${deg} 32 32)`}
          opacity="0.85"
        />
      ))}
      <circle cx="32" cy="32" r="7" fill="white" opacity="0.95" />
      <circle cx="32" cy="32" r="4" fill={petal} />
    </svg>
  );
}

export function Butterfly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      <path d="M30 24C24 8 10 2 6 10c-4 8 8 18 22 16z" fill="currentColor" opacity="0.75" />
      <path d="M34 24c6-16 20-22 24-14 4 8-8 18-22 16z" fill="currentColor" opacity="0.75" />
      <path d="M30 26c-5 10-14 16-18 12-4-5 4-14 16-14z" fill="currentColor" opacity="0.55" />
      <path d="M34 26c5 10 14 16 18 12 4-5-4-14-16-14z" fill="currentColor" opacity="0.55" />
      <ellipse cx="32" cy="24" rx="1.6" ry="10" fill="currentColor" />
    </svg>
  );
}

export function Pearl({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="pearlGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" />
          <stop offset="55%" stopColor="#F5DDE8" />
          <stop offset="100%" stopColor="#DCD4F0" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10" fill="url(#pearlGrad)" />
      <circle cx="9" cy="9" r="3" fill="white" opacity="0.9" />
    </svg>
  );
}

export function PearlString({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 30" fill="none" className={className} aria-hidden="true">
      <path d="M2 22 Q110 -8 218 22" stroke="#DCD4F0" strokeWidth="1" fill="none" />
      {Array.from({ length: 11 }).map((_, i) => {
        const t = i / 10;
        const x = 8 + t * 204;
        const y = 22 - Math.sin(t * Math.PI) * 18;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="url(#pearlGrad2)" />
            <circle cx={x - 1.5} cy={y - 1.5} r="1.6" fill="white" opacity="0.9" />
          </g>
        );
      })}
      <defs>
        <radialGradient id="pearlGrad2" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" />
          <stop offset="60%" stopColor="#F5DDE8" />
          <stop offset="100%" stopColor="#C9BEE3" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function RibbonBow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 48" fill="none" className={className} aria-hidden="true">
      <path d="M40 24C30 10 12 8 12 20c0 10 16 12 24 6" fill="currentColor" opacity="0.8" />
      <path d="M40 24c10-14 28-16 28-4 0 10-16 12-24 6" fill="currentColor" opacity="0.8" />
      <path d="M36 26c-4 8-10 16-14 18 6 2 12-4 16-12" fill="currentColor" opacity="0.6" />
      <path d="M44 26c4 8 10 16 14 18-6 2-12-4-16-12" fill="currentColor" opacity="0.6" />
      <circle cx="40" cy="24" r="5" fill="currentColor" />
    </svg>
  );
}

export function FloatingDecor({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Flower className="absolute left-[6%] top-[18%] w-14 h-14 text-blush-deep/40 animate-float-y" />
      <Flower className="absolute right-[10%] top-[10%] w-10 h-10 text-lavender-deep/40 animate-float-slow" />
      <Butterfly className="absolute right-[16%] top-[42%] w-12 h-10 text-lavender-deep/50 animate-float-y" />
      <Pearl className="absolute left-[14%] bottom-[24%] w-5 h-5 animate-float-slow" />
      <Pearl className="absolute right-[28%] bottom-[14%] w-3 h-3 animate-float-y" />
      <Flower className="absolute left-[30%] bottom-[8%] w-8 h-8 text-sky-soft/50 animate-float-slow" />
      <Sparkles className="absolute right-[36%] top-[24%] w-5 h-5 text-blush-deep/40 animate-float-y" />
    </div>
  );
}
