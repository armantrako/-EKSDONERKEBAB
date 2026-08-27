import React from 'react';
import { motion } from 'framer-motion';
import { Users, Flame, Check, ArrowRight } from 'lucide-react';
import { COMBOS_DATA } from '../data/combosData';
import { ComboItem } from '../types';

interface ComboSectionProps {
  onSelectCombo: (combo: ComboItem) => void;
}

export const ComboSection: React.FC<ComboSectionProps> = ({ onSelectCombo }) => {
  return (
    <section className="py-24 relative overflow-hidden bg-brand-surface/40">
      {/* Background ambient gradient */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/40 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <Users className="w-3.5 h-3.5" />
            <span>Ekipa & Ušteda</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            UZMI EKIPU. <br />
            <span className="orange-gradient-text">UZMI COMBO.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-3">
            Kombinacija omiljenih donera i ledenog osvježenja u paketu stvorenom za dvoje,
            druženje ili glad koja ne pita.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMBOS_DATA.map((combo, idx) => (
            <motion.div
              key={combo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-3xl p-6 glass-card glass-card-hover flex flex-col justify-between relative overflow-hidden border border-white/10 ${
                idx === 0
                  ? 'md:col-span-2 lg:col-span-1 bg-gradient-to-br from-brand-orange/15 to-transparent border-brand-orange/30'
                  : ''
              }`}
            >
              {/* Top Tag & Savings Badge */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-orange text-white flex items-center gap-1 shadow-md shadow-brand-orange/30">
                  <Flame className="w-3 h-3 fill-current" />
                  {combo.badge}
                </span>
                {combo.savings && (
                  <span className="text-[11px] font-bold text-brand-amber uppercase tracking-wider">
                    {combo.savings}
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <div className="mb-4">
                <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase tracking-wide">
                  {combo.title}
                </h3>
                <div className="mt-2 font-display font-black text-2xl text-brand-amber">
                  {combo.price}
                </div>
              </div>

              {/* Items List */}
              <div className="my-4 space-y-2 py-3 border-y border-white/10">
                {combo.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-brand-cream/80 font-medium">
                    <Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Description */}
              <p className="text-xs text-brand-cream/60 mb-6">{combo.description}</p>

              {/* Action Button */}
              <button
                onClick={() => onSelectCombo(combo)}
                className="w-full py-3 rounded-2xl bg-white/10 hover:bg-brand-orange text-white text-xs font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group shadow-md"
              >
                <span>Naruči Ovaj Combo</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Combo Disclaimer */}
        <p className="text-center text-[11px] text-brand-muted mt-8">
          * Cijene i dostupnost pojedinačnih combo paketa mogu zavisiti od lokacije, poslovnice i
          dostavne platforme.
        </p>
      </div>
    </section>
  );
};
