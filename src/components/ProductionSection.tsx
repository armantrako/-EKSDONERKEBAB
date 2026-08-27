import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Factory, CheckCircle2, Layers } from 'lucide-react';
import { PRODUCTION_PLANS } from '../data/storyData';

export const ProductionSection: React.FC = () => {
  const standards = [
    {
      name: 'HALAL CERTIFIKAT',
      desc: 'Potpuna usklađenost sa strogim vjerskim i prehrambenim standardima kvaliteta.',
      badge: '100% Halal',
      color: 'from-emerald-500/20 to-emerald-700/5',
      borderColor: 'border-emerald-500/30',
      iconColor: 'text-emerald-400',
    },
    {
      name: 'IFS FOOD STANDARD',
      desc: 'Međunarodni standard za sigurnost hrane i visoki nivo higijensko-tehnoloških procesa.',
      badge: 'Global Safety',
      color: 'from-brand-orange/20 to-brand-orange/5',
      borderColor: 'border-brand-orange/30',
      iconColor: 'text-brand-orange',
    },
    {
      name: 'HACCP SISTEM',
      desc: 'Kontinuirana kontrola svih kritičnih tačaka od prijema sirovine do gotovog obroka.',
      badge: 'Stroga Kontrola',
      color: 'from-brand-amber/20 to-brand-amber/5',
      borderColor: 'border-brand-amber/30',
      iconColor: 'text-brand-amber',
    },
  ];

  return (
    <section id="proizvodnja" className="py-24 sm:py-32 relative overflow-hidden bg-noise">
      {/* Background glow */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <Factory className="w-3.5 h-3.5" />
            <span>Industrijski Sistem • Vemato Mostar</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            NIJE SAMO DONER. <br />
            <span className="orange-gradient-text">PROIZVODNJA JE TEMELJ.</span>
          </h2>
          <p className="text-brand-cream/70 text-base sm:text-lg mt-4 leading-relaxed font-normal">
            &quot;Od sirovine do gotovog proizvoda — proizvodnja je dio priče.&quot; Iza brenda Žeks Doner
            stoji namjenski proizvodni pogon u Mostaru povezan sa kompanijom Vemato (sa oko 80
            zaposlenih u pogonu), opremljen za preradu velikog obima po najvišim evropskim
            kriterijima.
          </p>
        </div>

        {/* 3 Standards Holographic Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {standards.map((std, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`rounded-3xl p-6 sm:p-8 glass-card border ${std.borderColor} bg-gradient-to-br ${std.color} relative overflow-hidden group hover:scale-[1.02] transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-white/10 ${std.iconColor} border border-white/10`}>
                  {std.badge}
                </span>
                <ShieldCheck className={`w-6 h-6 ${std.iconColor}`} />
              </div>
              <h3 className="font-display font-black text-xl text-white uppercase mb-2">
                {std.name}
              </h3>
              <p className="text-xs text-brand-cream/75 leading-relaxed font-normal">
                {std.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Future Product Lines Bento Showcase */}
        <div className="rounded-3xl p-8 sm:p-10 glass-card border border-white/10 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-brand-amber text-xs font-black uppercase tracking-wider mb-2">
                <Layers className="w-4 h-4" />
                <span>Razvoj Proizvodnog Asortimana</span>
              </div>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
                Planovi za Nova Tržišta & EU
              </h3>
              <p className="text-xs sm:text-sm text-brand-cream/70 mt-2">
                Pogon u Mostaru projektovan je za značajno veći obim od trenutnih 6 tona dnevno.
                U fazi pripreme i plasmana nalazi se kompletna linija premium gotovih mesnih
                proizvoda.
              </p>
            </div>

            {/* Tags Grid */}
            <div className="flex flex-wrap gap-2.5 max-w-lg">
              {PRODUCTION_PLANS.map((item, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 rounded-xl glass-card border border-white/15 text-xs font-bold uppercase tracking-wider text-brand-cream hover:border-brand-orange/60 hover:text-brand-orange transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
