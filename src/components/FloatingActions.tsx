import React, { useState, useEffect } from 'react';
import { Utensils, MapPin, ArrowUp, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingActionsProps {
  onOpenOrderModal: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ onOpenOrderModal }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Sticky Floating Bottom Bar */}
      <div className="fixed bottom-4 left-4 right-4 z-40 sm:hidden">
        <div className="glass-card p-2 rounded-2xl border border-white/20 shadow-2xl backdrop-blur-2xl flex items-center justify-between gap-2 bg-brand-darker/90">
          <a
            href="#meni"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-white text-[11px] font-bold uppercase tracking-wider"
          >
            <Utensils className="w-3.5 h-3.5 text-brand-orange" />
            <span>Meni</span>
          </a>

          <a
            href="#lokacije"
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-white text-[11px] font-bold uppercase tracking-wider"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-amber" />
            <span>Lokacije</span>
          </a>

          <button
            onClick={onOpenOrderModal}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl orange-gradient text-white text-[11px] font-extrabold uppercase tracking-wider shadow-lg shadow-brand-orange/40"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Naruči</span>
          </button>
        </div>
      </div>

      {/* Desktop Floating Back To Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            aria-label="Vrati se na vrh stranice"
            className="hidden sm:flex fixed bottom-8 right-8 z-40 w-12 h-12 rounded-2xl glass-card hover:bg-brand-orange text-white items-center justify-center shadow-xl border border-white/20 hover:border-brand-orange transition-all duration-300 group"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};
