import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, AlertCircle } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="recenzije" className="py-24 sm:py-32 relative overflow-hidden bg-brand-darker">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Agregirane Ocjene</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            KAŽU DA JE <span className="orange-gradient-text">DOBAR.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-3">
            Pregled stvarnih i verifikovanih prosječnih ocjena posjetilaca po gradovima i
            poslovnicama.
          </p>
        </div>

        {/* Ratings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {REVIEWS_DATA.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl p-6 glass-card glass-card-hover border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-black text-lg text-white uppercase">
                    {rev.city}
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-amber/15 border border-brand-amber/30 text-brand-amber font-black text-sm">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{rev.rating.toFixed(1)} / 5</span>
                  </div>
                </div>

                <p className="text-xs text-brand-cream/80 leading-relaxed font-medium mb-4">
                  &ldquo;{rev.highlight}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 text-[10px] uppercase tracking-wider text-brand-muted">
                {rev.source}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mandatory Disclaimer Box */}
        <div className="mt-12 p-4 rounded-2xl glass-card border border-brand-amber/30 bg-brand-amber/5 max-w-2xl mx-auto flex items-center justify-center gap-3 text-center">
          <AlertCircle className="w-4 h-4 text-brand-amber shrink-0" />
          <p className="text-xs text-brand-cream/80 font-semibold">
            Ocjene su prikupljene iz različitih javnih platformi i mogu se vremenom mijenjati.
          </p>
        </div>
      </div>
    </section>
  );
};
