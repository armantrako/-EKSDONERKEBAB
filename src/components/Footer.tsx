import React from 'react';
import { Instagram, Facebook, ShoppingBag, MapPin, ArrowUp } from 'lucide-react';
import { BASE_MAPS_URL } from '../data/locationsData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-brand-darker pt-16 pb-12 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-orange">
                <img
                  src="/assets/logo-badge.jpg"
                  alt="Žeks Doner"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-black text-2xl text-white tracking-wider">
                ŽEKS DÖNER
              </span>
            </div>
            <p className="text-xs text-brand-cream/70 max-w-sm leading-relaxed">
              &quot;Pravi doner. Prava priča.&quot; Bosanski lanac brze hrane sa vlastitom industrijskom
              proizvodnjom mesa u Mostaru i standardima IFS, HALAL i HACCP.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/zeks.doner/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-brand-cream/80 hover:text-brand-orange hover:border-brand-orange/50 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/zeks.doner/?locale=hr_HR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-brand-cream/80 hover:text-brand-orange hover:border-brand-orange/50 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://korpa.ba/partner/zeks-doner-ilidza"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-brand-cream/80 hover:text-brand-orange hover:border-brand-orange/50 transition-all"
                aria-label="Korpa.ba"
              >
                <ShoppingBag className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-4">
              Navigacija
            </h4>
            <ul className="space-y-2 text-xs text-brand-cream/70">
              <li>
                <a href="#meni" className="hover:text-brand-orange transition-colors">
                  Meni & Cijene
                </a>
              </li>
              <li>
                <a href="#o-nama" className="hover:text-brand-orange transition-colors">
                  O Nama & Istorijat
                </a>
              </li>
              <li>
                <a href="#proizvodnja" className="hover:text-brand-orange transition-colors">
                  Proizvodnja Vemato
                </a>
              </li>
              <li>
                <a href="#meso" className="hover:text-brand-orange transition-colors">
                  6 Tona Hercegovačkog Mesa
                </a>
              </li>
              <li>
                <a href="#lokacije" className="hover:text-brand-orange transition-colors">
                  Lokacije & Poslovnice
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-4">
              Gradovi
            </h4>
            <ul className="space-y-2 text-xs text-brand-cream/70">
              <li>Sarajevo (Titova, Koševo, Drvenija, Malta, Ilidža)</li>
              <li>Mostar (Stjepana Radića bb)</li>
              <li>Zenica (Maršala Tita)</li>
              <li>Vitez (Magistrala M5)</li>
              <li>Neum & Cazin</li>
            </ul>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white mb-4">
              Dostava & Mape
            </h4>
            <ul className="space-y-2 text-xs text-brand-cream/70">
              <li>
                <a
                  href="https://korpa.ba/partner/zeks-doner-ilidza"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-amber hover:underline flex items-center gap-1"
                >
                  <ShoppingBag className="w-3 h-3" />
                  <span>Korpa.ba (Ilidža)</span>
                </a>
              </li>
              <li>
                <a
                  href={BASE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-orange flex items-center gap-1"
                >
                  <MapPin className="w-3 h-3" />
                  <span>Google Maps Pretraga</span>
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-brand-orange">
                  Kontakt & Poslovni Upiti
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <div>© 2026 Žeks Doner. Sva prava zadržana.</div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] uppercase tracking-wider">
              100% Halal • Domaće Hercegovačko Meso
            </span>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full glass-card hover:bg-white/10 text-white transition-colors"
              aria-label="Vrati se na vrh"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
