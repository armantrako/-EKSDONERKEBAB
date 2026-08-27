import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Star, ShoppingBag } from 'lucide-react';
import { LocationItem } from '../types';

interface LocationCardProps {
  location: LocationItem;
}

export const LocationCard: React.FC<LocationCardProps> = ({ location }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`rounded-3xl p-6 glass-card glass-card-hover border flex flex-col justify-between relative overflow-hidden ${
        location.isActive ? 'border-white/10' : 'border-white/5 opacity-60 bg-black/40'
      }`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/10 text-white flex items-center gap-1">
            <MapPin className="w-3 h-3 text-brand-orange" />
            {location.city}
          </span>

          {location.rating ? (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-amber/10 border border-brand-amber/30 text-brand-amber text-xs font-black">
              <Star className="w-3 h-3 fill-current" />
              <span>{location.rating.toFixed(1)}</span>
            </div>
          ) : !location.isActive ? (
            <span className="text-[10px] uppercase font-bold text-rose-400 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              Zatvoreno
            </span>
          ) : null}
        </div>

        {/* Name & Address */}
        <h3 className="font-display font-black text-xl text-white uppercase tracking-wide mb-1">
          {location.name}
        </h3>
        <p className="text-xs text-brand-cream/80 font-medium mb-3">{location.address}</p>

        {/* Notes */}
        {location.notes && (
          <p className="text-[11px] text-brand-cream/60 leading-relaxed font-normal mb-4">
            {location.notes}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
        <a
          href={location.googleMapsQuery}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all duration-200 border border-white/10"
        >
          <MapPin className="w-3.5 h-3.5 text-brand-orange" />
          <span>Google Maps</span>
          <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
        </a>

        {location.korpaUrl && (
          <a
            href={location.korpaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl orange-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-md shadow-brand-orange/30 hover:scale-105 transition-all duration-200"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Korpa.ba</span>
          </a>
        )}
      </div>
    </motion.div>
  );
};
