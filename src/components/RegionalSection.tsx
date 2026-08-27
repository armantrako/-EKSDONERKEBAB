import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Sparkles, ArrowRight } from 'lucide-react';

export const RegionalSection: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>('BiH');

  const regions = [
    {
      id: 'BiH',
      country: 'Bosna i Hercegovina',
      status: 'Matično Tržište & Proizvodnja',
      details: 'Pogon Mostar (Vemato) + mreža poslovnica (Sarajevo, Mostar, Zenica, Vitez, Neum, Cazin...).',
      isHome: true,
    },
    {
      id: 'HR',
      country: 'Hrvatska',
      status: 'Distribucija & Plasman',
      details: 'Izvoz i plasman pripremljenih mesnih proizvoda prema partnerskim kanalima.',
    },
    {
      id: 'SRB',
      country: 'Srbija',
      status: 'Regionalni Plasman',
      details: 'Distribucija prerađenog doner mesa i gotovih proizvoda.',
    },
    {
      id: 'MNE',
      country: 'Crna Gora',
      status: 'Regionalni Plasman',
      details: 'Sezonska i cjelogodišnja distribucija doner sirovine.',
    },
    {
      id: 'KOS',
      country: 'Kosovo',
      status: 'Regionalni Plasman',
      details: 'Zastupljenost na tržištu brze hrane.',
    },
    {
      id: 'NMK',
      country: 'Sjeverna Makedonija',
      status: 'Regionalni Plasman',
      details: 'Plasman standardizovanih mesnih proizvoda.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-noise">
      {/* Ambient background glows */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/40 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>Regionalno Širenje</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            IZ HERCEGOVINE <br />
            <span className="orange-gradient-text">PREMA REGIJI.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-3">
            Ono što je počelo kao lokalna priča u Mostaru, danas je međunarodno priznat standard.
            Proizvodi se plasiraju u 6 zemalja regije uz pripremu za snažan ulazak na tržište EU.
          </p>
        </div>

        {/* Balkan Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((reg) => (
            <motion.div
              key={reg.id}
              onClick={() => setSelectedRegion(reg.id)}
              whileHover={{ y: -4 }}
              className={`rounded-3xl p-6 glass-card cursor-pointer transition-all duration-300 border ${
                selectedRegion === reg.id
                  ? 'border-brand-orange bg-brand-orange/10 shadow-xl shadow-brand-orange/20'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className={`w-3 h-3 rounded-full ${reg.isHome ? 'bg-brand-orange animate-ping' : 'bg-brand-amber'}`} />
                  <span className="font-display font-black text-lg text-white uppercase">
                    {reg.country}
                  </span>
                </div>
                <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                  reg.isHome ? 'bg-brand-orange text-white' : 'bg-white/10 text-brand-cream/70'
                }`}>
                  {reg.status}
                </span>
              </div>
              <p className="text-xs text-brand-cream/70 leading-relaxed font-normal">
                {reg.details}
              </p>
            </motion.div>
          ))}
        </div>

        {/* EU Expansion Banner */}
        <div className="mt-10 rounded-3xl p-6 sm:p-8 glass-card border border-brand-amber/30 bg-gradient-to-r from-brand-amber/15 via-brand-surface to-brand-darker flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-amber/20 flex items-center justify-center shrink-0 border border-brand-amber/40">
              <Sparkles className="w-6 h-6 text-brand-amber" />
            </div>
            <div>
              <h4 className="font-display font-black text-lg text-white uppercase">
                Evropska Unija (EU) — Sljedeća Faza
              </h4>
              <p className="text-xs text-brand-cream/70 mt-0.5">
                Usklađeni standardi IFS, HALAL i HACCP omogućavaju plasman na police i restorane
                širom Evropske Unije.
              </p>
            </div>
          </div>
          <a
            href="#proizvodnja"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-white border border-white/15"
          >
            <span>Pogledaj Standarde</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-orange" />
          </a>
        </div>
      </div>
    </section>
  );
};
