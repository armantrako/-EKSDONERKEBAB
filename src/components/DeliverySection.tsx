import React from 'react';
import { ShoppingBag, ArrowRight, Sparkles, Truck } from 'lucide-react';

interface DeliverySectionProps {
  onOpenOrderModal: () => void;
}

export const DeliverySection: React.FC<DeliverySectionProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-24 relative overflow-hidden bg-brand-surface/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-16 glass-card border border-brand-orange/30 overflow-hidden bg-gradient-to-r from-brand-orange/20 via-brand-surface to-brand-darker">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-orange text-white text-xs font-black uppercase tracking-widest mb-4">
                <Truck className="w-3.5 h-3.5" />
                <span>Brza Dostava & Preuzimanje</span>
              </div>
              <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight leading-none">
                GLADAN? <br />
                <span className="orange-gradient-text">NARUČI ŽEKSA.</span>
              </h2>
              <p className="text-base sm:text-lg text-brand-cream/80 mt-4 max-w-xl font-normal">
                Naruči omiljeni kebab, durum ili doner box direktno na kućnu adresu ili preuzmi u
                najbližoj poslovnici.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                {/* Korpa.ba Official Partner Link */}
                <a
                  href="https://korpa.ba/partner/zeks-doner-ilidza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl orange-gradient text-white font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-brand-orange/30 hover:scale-105 transition-all duration-300 group"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Naruči preko Korpa.ba (Ilidža)</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>

                {/* Interactive Order Customizer */}
                <button
                  onClick={onOpenOrderModal}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl glass-card hover:bg-white/10 text-white font-bold text-sm uppercase tracking-wider border border-white/20 transition-all duration-300"
                >
                  <Sparkles className="w-4 h-4 text-brand-amber" />
                  <span>Kreiraj Narudžbu</span>
                </button>
              </div>

              <p className="text-[11px] text-brand-muted mt-4">
                * Korpa.ba link vodi na provjerenu online stranicu poslovnice Žeks Doner Ilidža
                (Sarajevo).
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-brand-orange/40 shadow-2xl shadow-brand-orange/30 animate-float">
                <img
                  src="/assets/logo-badge.jpg"
                  alt="Žeks Doner Najbolji Doner u Gradu"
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
