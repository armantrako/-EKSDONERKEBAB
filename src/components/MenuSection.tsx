import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Info, CheckCircle2 } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuCategory, MenuItem } from '../types';
import { MenuCard } from './MenuCard';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('ALL');

  const categories: { id: MenuCategory; label: string; count: number }[] = [
    { id: 'ALL', label: 'Sve', count: MENU_ITEMS.length },
    {
      id: 'KEBAB',
      label: 'Kebab',
      count: MENU_ITEMS.filter((i) => i.category === 'KEBAB').length,
    },
    {
      id: 'DURUM',
      label: 'Durum',
      count: MENU_ITEMS.filter((i) => i.category === 'DURUM').length,
    },
    {
      id: 'MAXI',
      label: 'Maxi',
      count: MENU_ITEMS.filter((i) => i.category === 'MAXI').length,
    },
    {
      id: 'DONER_BOX',
      label: 'Doner Box',
      count: MENU_ITEMS.filter((i) => i.category === 'DONER_BOX').length,
    },
    {
      id: 'DRINKS',
      label: 'Piće',
      count: MENU_ITEMS.filter((i) => i.category === 'DRINKS').length,
    },
  ];

  const filteredItems =
    activeCategory === 'ALL'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="meni" className="py-24 sm:py-32 relative overflow-hidden bg-noise">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-amber/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-3">
              <Utensils className="w-3.5 h-3.5" />
              <span>Autentični Meni</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
              MENI KOJI <span className="orange-gradient-text">VOLIŠ.</span>
            </h2>
            <p className="text-brand-cream/70 text-sm sm:text-base mt-2 max-w-xl">
              Originalna receptura, svježe somun lepinje, rolane durum tortilje i 100% domaće
              hercegovačko meso pripremljeno po najvišim standardima.
            </p>
          </div>

          {/* Price Disclaimer Badge */}
          <div className="flex items-start gap-2 p-3.5 rounded-2xl glass-card border border-white/10 max-w-sm">
            <Info className="w-4 h-4 text-brand-amber shrink-0 mt-0.5" />
            <p className="text-[11px] text-brand-cream/70 leading-normal">
              <span className="font-bold text-white uppercase">Napomena:</span> Cijene mogu
              blago varirati zavisno od pojedinačne poslovnice i dostavnih platformi.
            </p>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-5 py-3 rounded-2xl text-xs font-black uppercase tracking-wider transition-all duration-300 whitespace-nowrap flex items-center gap-2 ${
                  isActive
                    ? 'text-white orange-gradient shadow-lg shadow-brand-orange/40 scale-105'
                    : 'glass-card text-brand-cream/70 hover:text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-black/30 text-white' : 'bg-white/10 text-brand-muted'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} onSelectItem={onSelectItem} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Feature Promo Banner inside Menu */}
        <div className="mt-16 rounded-3xl p-6 sm:p-10 glass-card border border-white/15 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-amber/20 text-brand-amber text-xs font-black uppercase tracking-wider mb-3 border border-brand-amber/30">
                100% Halal Certificirano
              </span>
              <h3 className="font-display font-black text-2xl sm:text-4xl text-white uppercase tracking-tight">
                Zašto je Žeks Doner poseban?
              </h3>
              <p className="text-sm sm:text-base text-brand-cream/80 mt-2 max-w-2xl">
                Oko 90% mesa potiče iz Hercegovine, prerađuje se u vlastitom pogonu Vemato u
                Mostaru uz stroge HACCP i IFS međunarodne standarde kvaliteta.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Domaća receptura</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Dnevno svježe lepinje</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-brand-orange" />
                  <span>Provjereno porijeklo mesa</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-2 border-brand-orange/40 shadow-2xl shadow-brand-orange/20">
                <img
                  src="/assets/menu-promo.jpg"
                  alt="Žeks Doner Kebab, Durum i Box"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
