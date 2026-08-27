import React from 'react';
import { Sparkles, Flame, ShieldCheck, MapPin } from 'lucide-react';

export const Marquee: React.FC = () => {
  const items = [
    { text: 'ŽEKS DÖNER', icon: Flame, highlight: true },
    { text: '100% HERCEGOVAČKO MESO', icon: ShieldCheck },
    { text: '6 TONA DNEVNO', icon: Sparkles },
    { text: '100% HALAL & IFS STANDARD', icon: ShieldCheck },
    { text: 'SARAJEVO • MOSTAR • ZENICA', icon: MapPin },
    { text: 'VITEZ • NEUM • CAZIN', icon: MapPin },
    { text: 'PROIZVODNJA VEMATO MOSTAR', icon: Sparkles },
    { text: 'PRAVI DONER. PRAVA PRIČA.', icon: Flame, highlight: true },
    { text: 'OD 2014. GODINE', icon: Sparkles },
    { text: 'BEZ KOMPROMISA U KVALITETU', icon: ShieldCheck },
  ];

  return (
    <div className="relative py-4 bg-brand-orange text-brand-darker font-display font-black uppercase tracking-wider overflow-hidden shadow-2xl -rotate-1 scale-105 my-8 border-y-2 border-brand-amber">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items, ...items].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 mx-4 text-xs sm:text-sm md:text-base tracking-widest font-black"
            >
              <Icon className="w-4 h-4 opacity-90" />
              <span className={item.highlight ? 'text-white underline decoration-black decoration-2 underline-offset-4' : ''}>
                {item.text}
              </span>
              <span className="opacity-50">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
