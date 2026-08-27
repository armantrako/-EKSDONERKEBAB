import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Sparkles, Utensils, ArrowUpRight } from 'lucide-react';
import { BASE_MAPS_URL } from '../data/locationsData';

interface NavbarProps {
  onOpenOrderModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenOrderModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Meni', href: '#meni', icon: Utensils },
    { name: 'O Nama', href: '#o-nama', icon: Sparkles },
    { name: 'Proizvodnja', href: '#proizvodnja' },
    { name: 'Meso 6T', href: '#meso' },
    { name: 'Lokacije', href: '#lokacije', icon: MapPin },
    { name: 'Recenzije', href: '#recenzije' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-3.5 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-full pr-3"
            >
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-brand-orange/60 shadow-lg shadow-brand-orange/20 transition-transform duration-300 group-hover:scale-105 group-hover:border-brand-amber">
                <img
                  src="/assets/logo-badge.jpg"
                  alt="Žeks Döner Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-black text-xl tracking-wider text-white group-hover:text-brand-orange transition-colors">
                    ŽEKS DÖNER
                  </span>
                  <span className="inline-block px-1.5 py-0.5 text-[9px] font-bold tracking-widest uppercase bg-brand-orange/20 text-brand-orange rounded border border-brand-orange/30">
                    2026
                  </span>
                </div>
                <span className="text-[10px] tracking-widest uppercase text-brand-muted font-semibold">
                  Pravi doner. Prava priča.
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 glass-card px-4 py-1.5 rounded-full border border-white/10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="relative px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-cream/80 hover:text-white transition-colors duration-200 group rounded-full hover:bg-white/5"
                >
                  <span>{link.name}</span>
                  <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full" />
                </a>
              ))}
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={BASE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white/90 hover:text-white glass-card hover:bg-white/10 rounded-full border border-white/15 transition-all duration-300"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                <span>Pronađi Žeksa</span>
              </a>

              <button
                onClick={onOpenOrderModal}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full orange-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-brand-orange/30 hover:shadow-brand-orange/60 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 transition-transform group-hover:rotate-12" />
                  <span>Naruči Žeksa</span>
                </span>
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={onOpenOrderModal}
                className="px-3 py-1.5 rounded-full orange-gradient text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md shadow-brand-orange/30"
              >
                Naruči
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-full glass-card border border-white/15 text-white hover:text-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange"
                aria-label="Otvori meni"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-brand-darker/95 backdrop-blur-3xl pt-24 pb-8 px-6 flex flex-col justify-between sm:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-3">
              <div className="pb-3 mb-2 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-brand-muted font-bold">
                  Navigacija
                </span>
                <span className="text-[10px] uppercase font-bold text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded border border-brand-orange/20">
                  Žeks Doner BiH
                </span>
              </div>

              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="flex items-center justify-between py-3 px-4 rounded-xl glass-card border border-white/5 hover:border-brand-orange/40 text-base font-bold uppercase tracking-wider text-brand-cream hover:text-brand-orange"
                >
                  <div className="flex items-center gap-3">
                    {link.icon && <link.icon className="w-4 h-4 text-brand-orange" />}
                    <span>{link.name}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </motion.a>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-3">
              <a
                href={BASE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl glass-card border border-white/15 text-xs font-bold uppercase tracking-wider text-white"
              >
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>Pronađi najbližu poslovnicu na mapi</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenOrderModal();
                }}
                className="w-full py-3.5 rounded-xl orange-gradient text-white text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-brand-orange/40 text-center"
              >
                Pregledaj Meni & Naruči
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
