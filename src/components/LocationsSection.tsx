import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Search, ExternalLink, Info, Navigation } from 'lucide-react';
import { LOCATIONS_DATA, CITIES, BASE_MAPS_URL } from '../data/locationsData';
import { LocationCard } from './LocationCard';

export const LocationsSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Sve lokacije');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredLocations = LOCATIONS_DATA.filter((loc) => {
    const matchesCity = selectedCity === 'Sve lokacije' || loc.city.toLowerCase() === selectedCity.toLowerCase();
    const matchesSearch =
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <section id="lokacije" className="py-24 sm:py-32 relative overflow-hidden bg-brand-surface/50">
      {/* Background glow */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-3">
              <MapPin className="w-3.5 h-3.5" />
              <span>Mreža Poslovnica</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
              PRONAĐI SVOG <span className="orange-gradient-text">ŽEKSA.</span>
            </h2>
            <p className="text-brand-cream/70 text-sm sm:text-base mt-2 max-w-xl">
              Pronađi najbližu poslovnicu u Sarajevu, Mostaru, Zenici, Vitezu, Neumu ili Cazinu.
              Svježe pečeno i spremno za ponijeti ili pojesti na licu mjesta.
            </p>
          </div>

          {/* Master Google Maps CTA */}
          <a
            href={BASE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-card hover:bg-white/10 text-white font-extrabold text-xs uppercase tracking-wider border border-white/20 hover:border-brand-orange/60 transition-all duration-300 group shrink-0"
          >
            <Navigation className="w-4 h-4 text-brand-orange group-hover:rotate-45 transition-transform" />
            <span>Otvori Sve na Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60 ml-1" />
          </a>
        </div>

        {/* Filter Toolbar: City Pills + Search Input */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          {/* City tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CITIES.map((city) => {
              const isActive = selectedCity === city;
              return (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'orange-gradient text-white shadow-md shadow-brand-orange/30'
                      : 'glass-card text-brand-cream/70 hover:text-white border border-white/10'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Pretraži ulicu ili naselje..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-card border border-white/15 text-xs text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors"
            />
          </div>
        </div>

        {/* Locations Grid */}
        {filteredLocations.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredLocations.map((loc) => (
                <LocationCard key={loc.id} location={loc} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-16 rounded-3xl glass-card border border-white/10 p-8">
            <p className="text-sm text-brand-cream/70">
              Nema pronađenih poslovnica za zadati kriterij.
            </p>
            <button
              onClick={() => {
                setSelectedCity('Sve lokacije');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl orange-gradient text-white text-xs font-bold uppercase"
            >
              Prikaži sve lokacije
            </button>
          </div>
        )}

        {/* Informational note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-center text-xs text-brand-muted">
          <Info className="w-3.5 h-3.5 text-brand-orange shrink-0" />
          <span>
            Prikazane su potvrđene aktivne i referentne lokacije brenda sa direktnim Google Maps
            pretragama.
          </span>
        </div>
      </div>
    </section>
  );
};
