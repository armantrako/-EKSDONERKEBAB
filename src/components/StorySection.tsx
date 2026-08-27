import React from 'react';
import { motion } from 'framer-motion';
import { History } from 'lucide-react';
import { STORY_TIMELINE } from '../data/storyData';

export const StorySection: React.FC = () => {
  return (
    <section id="o-nama" className="py-24 sm:py-32 relative overflow-hidden bg-brand-darker">
      {/* Background shapes */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-amber/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <History className="w-3.5 h-3.5" />
            <span>Naša Priča • Od 2014.</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            OD MALOG KIOSKA <br />
            <span className="orange-gradient-text">DO VELIKE PRIČE.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-4 font-normal leading-relaxed">
            Iza Žeks Donera stoji Želimir Marić i vizija o pravom, domaćem doneru sa
            standardizovanim kvalitetom. Počelo je 2014. u Mostaru sa jednim kioskom, a danas je to
            industrijski sistem povezan sa modernom proizvodnjom mesa Vemato.
          </p>
        </div>

        {/* Authentic Historical Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="relative rounded-3xl overflow-hidden glass-card border border-white/10 p-3 group">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-dark">
              <img
                src="/assets/kiosk-story-1.jpg"
                alt="Početak Žeks Donera u Mostaru kao mali kiosk"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded bg-brand-orange text-white">
                  Originalna Arhiva • Mostar 2014
                </span>
                <p className="text-xs font-bold text-white mt-1">
                  Mali kiosk u kojem je nastala prva receptura Žeks Donera.
                </p>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden glass-card border border-white/10 p-3 group">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-brand-dark">
              <img
                src="/assets/kiosk-story-2.jpg"
                alt="Žeks Doner prepoznatljivi brending i širenje"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded bg-brand-amber text-brand-darker">
                  Prepoznatljiv Identitet
                </span>
                <p className="text-xs font-bold text-white mt-1">
                  Kultni slogani &quot;Uzmi me!&quot; i &quot;Kušaj me!&quot; koji su osvojili gradove BiH.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {STORY_TIMELINE.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-3xl p-5 glass-card glass-card-hover border border-white/10 flex flex-col justify-between"
            >
              <div>
                <span className="font-display font-black text-2xl text-brand-orange block mb-2">
                  {item.year}
                </span>
                <span className="text-[10px] uppercase font-bold text-brand-amber block mb-2">
                  {item.highlight}
                </span>
                <h4 className="font-display font-bold text-sm text-white uppercase mb-2">
                  {item.title}
                </h4>
                <p className="text-xs text-brand-cream/70 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
