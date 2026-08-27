import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Flame } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onSelectItem: (item: MenuItem) => void;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, onSelectItem }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35 }}
      className="group relative rounded-3xl p-5 glass-card glass-card-hover flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient background glow on hover */}
      <div className="absolute -inset-px bg-gradient-to-br from-brand-orange/20 via-transparent to-brand-amber/10 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Card Image Area */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-brand-dark mb-4 shadow-md">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
          />

          {/* Gradient overlay on image */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Top Badge */}
          {item.badge && (
            <div className="absolute top-3 left-3 z-10">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-orange text-white shadow-lg shadow-brand-orange/40">
                <Flame className="w-3 h-3 fill-current" />
                {item.badge}
              </span>
            </div>
          )}

          {/* Price Tag Overlay */}
          <div className="absolute bottom-3 right-3 z-10">
            <span className="font-display font-black text-base sm:text-lg text-brand-cream bg-brand-darker/90 backdrop-blur-md px-3 py-1 rounded-xl border border-white/20 shadow-md">
              {item.price}
            </span>
          </div>
        </div>

        {/* Item Title & Tag */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="font-display font-black text-lg text-white uppercase tracking-wide group-hover:text-brand-orange transition-colors">
            {item.name}
          </h3>
        </div>

        {item.tag && (
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-brand-amber mb-2">
            {item.tag}
          </span>
        )}

        {/* Item Description */}
        <p className="text-xs text-brand-cream/70 font-normal leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>

      {/* Bottom Actions */}
      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-[11px] text-brand-muted uppercase font-semibold">
          100% Domaće
        </span>

        <button
          onClick={() => onSelectItem(item)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-brand-orange text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 group-hover:shadow-md group-hover:shadow-brand-orange/30 active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Odaberi</span>
        </button>
      </div>
    </motion.div>
  );
};
