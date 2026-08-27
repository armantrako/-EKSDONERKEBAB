import React from 'react';
import { Flame, MapPin } from 'lucide-react';

export const MeatSection: React.FC = () => {
  return (
    <section id="meso" className="py-24 sm:py-32 relative overflow-hidden bg-brand-darker">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-flame/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-16 glass-card border border-brand-orange/30 overflow-hidden bg-gradient-to-br from-brand-orange/10 via-brand-surface/90 to-brand-darker">
          {/* Background image watermark */}
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 opacity-20 pointer-events-none overflow-hidden">
            <img
              src="/assets/hero-doner.jpg"
              alt="Meso"
              className="w-full h-full object-cover object-center scale-125"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-surface via-brand-surface/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-2xl">
            {/* Top pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange text-white text-xs font-black uppercase tracking-widest mb-6 shadow-lg shadow-brand-orange/40">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>Porijeklo & Snaga</span>
            </div>

            {/* Giant Title */}
            <h2 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tight leading-[0.9]">
              6 TONA. <br />
              <span className="orange-gradient-text text-glow">SVAKI DAN.</span>
            </h2>

            {/* Paragraphs */}
            <p className="text-base sm:text-lg text-brand-cream/85 mt-6 leading-relaxed font-normal">
              Trenutno se u modernom proizvodnom pogonu u Mostaru prerađuje oko{' '}
              <strong className="text-white font-black">6 tona mesa dnevno</strong>, uz kapacitet
              koji je pripremljen i projektovan za značajno veći obim.
            </p>

            <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-amber/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-amber" />
                </div>
                <div>
                  <h4 className="font-display font-black text-lg text-white uppercase">
                    Oko 90% Mesa Dolazi iz Hercegovine
                  </h4>
                  <p className="text-xs text-brand-cream/70 mt-0.5">
                    Ostatak se pažljivo nabavlja iz drugih krajeva Bosne i Hercegovine sa strogom
                    kontrolom sljedivosti i kvaliteta.
                  </p>
                </div>
              </div>
            </div>

            {/* Highlights Grid */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl glass-card border border-white/10">
                <div className="font-display font-black text-2xl text-brand-orange">100%</div>
                <div className="text-[11px] font-bold text-white uppercase tracking-wider mt-0.5">
                  Halal Certificirano
                </div>
              </div>
              <div className="p-4 rounded-xl glass-card border border-white/10">
                <div className="font-display font-black text-2xl text-brand-amber">IFS Food</div>
                <div className="text-[11px] font-bold text-white uppercase tracking-wider mt-0.5">
                  Međunarodni Standard
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
