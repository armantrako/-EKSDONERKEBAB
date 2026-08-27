import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Check, ShoppingBag, Plus, Minus, Sparkles } from 'lucide-react';
import { MenuItem, ComboItem } from '../types';
import { triggerDonerConfetti } from '../utils/confetti';

interface QuickOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItem: MenuItem | ComboItem | null;
}

export const QuickOrderModal: React.FC<QuickOrderModalProps> = ({
  isOpen,
  onClose,
  selectedItem,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSos, setSelectedSos] = useState<string>('Domaći Žeks Sos');
  const [selectedSalads, setSelectedSalads] = useState<string[]>([
    'Kupus',
    'Zelena salata',
    'Paradajz',
  ]);
  const [isOrdered, setIsOrdered] = useState(false);

  if (!isOpen) return null;

  const sosevi = ['Domaći Žeks Sos', 'Ljuti Čili Sos', 'Bijeli Sos sa Bijelim Lukom', 'Kečap & Majoneza'];
  const salate = ['Kupus', 'Zelena salata', 'Paradajz', 'Krastavci', 'Luk', 'Kukuruz'];

  const toggleSalad = (salad: string) => {
    if (selectedSalads.includes(salad)) {
      setSelectedSalads(selectedSalads.filter((s) => s !== salad));
    } else {
      setSelectedSalads([...selectedSalads, salad]);
    }
  };

  const handleSimulateOrder = () => {
    setIsOrdered(true);
    triggerDonerConfetti();
  };

  const handleModalClose = () => {
    setIsOrdered(false);
    setQuantity(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg rounded-3xl p-6 sm:p-8 glass-card border border-brand-orange/40 bg-brand-darker shadow-2xl my-8 text-left"
      >
        {/* Close Button */}
        <button
          onClick={handleModalClose}
          className="absolute top-4 right-4 p-2 rounded-full glass-card hover:bg-white/10 text-brand-muted hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {!isOrdered ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-brand-orange text-white text-[10px] font-black uppercase">
                Online Konfigurator
              </span>
            </div>

            <h3 className="font-display font-black text-2xl text-white uppercase mb-1">
              {selectedItem ? ('name' in selectedItem ? selectedItem.name : selectedItem.title) : 'Žeks Doner Specijalitet'}
            </h3>

            <p className="text-xs text-brand-cream/70 mb-6">
              Prilagodi svoje priloge i soseve po pravoj mostarskoj recepturi.
            </p>

            {/* Price Preview */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between mb-6">
              <div>
                <span className="text-[11px] text-brand-muted uppercase font-bold">Cijena</span>
                <div className="font-display font-black text-xl text-brand-amber">
                  {selectedItem ? selectedItem.price : '8,00 KM'}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-display font-black text-base text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Sosevi */}
            <div className="mb-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                Izaberi Sos:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {sosevi.map((sos) => (
                  <button
                    key={sos}
                    type="button"
                    onClick={() => setSelectedSos(sos)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all border ${
                      selectedSos === sos
                        ? 'border-brand-orange bg-brand-orange/20 text-white font-bold'
                        : 'border-white/10 glass-card text-brand-cream/70 hover:text-white'
                    }`}
                  >
                    {sos}
                  </button>
                ))}
              </div>
            </div>

            {/* Salate & Prilozi */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-white mb-2">
                Salate i Prilozi:
              </label>
              <div className="flex flex-wrap gap-2">
                {salate.map((salad) => {
                  const isChecked = selectedSalads.includes(salad);
                  return (
                    <button
                      key={salad}
                      type="button"
                      onClick={() => toggleSalad(salad)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                        isChecked
                          ? 'border-brand-amber bg-brand-amber/20 text-brand-amber'
                          : 'border-white/10 glass-card text-brand-cream/60'
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                      <span>{salad}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3">
              <button
                onClick={handleSimulateOrder}
                className="w-full py-4 rounded-2xl orange-gradient text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-brand-orange/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Potvrdi & Naruči</span>
              </button>

              <a
                href="https://korpa.ba/partner/zeks-doner-ilidza"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-2xl glass-card hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider text-center block border border-white/15"
              >
                Brza dostava preko Korpa.ba (Ilidža)
              </a>
            </div>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange flex items-center justify-center mx-auto mb-4 animate-bounce">
              <Sparkles className="w-8 h-8" />
            </div>

            <h3 className="font-display font-black text-2xl text-white uppercase mb-2">
              NARUDŽBA JE EVIDENTIRANA!
            </h3>

            <p className="text-xs text-brand-cream/80 max-w-sm mx-auto mb-6">
              Vaš izbor sa {quantity}x porcijom, {selectedSos} i svježim prilozima je zaprimljen.
              Pripremamo svježe i toplo po pravoj recepturi.
            </p>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left text-xs text-brand-cream/80 mb-6 space-y-1">
              <div>
                <strong>Stavka:</strong>{' '}
                {selectedItem ? ('name' in selectedItem ? selectedItem.name : selectedItem.title) : 'Žeks Doner'} ({quantity}x)
              </div>
              <div>
                <strong>Sos:</strong> {selectedSos}
              </div>
              <div>
                <strong>Prilozi:</strong> {selectedSalads.join(', ') || 'Bez dodataka'}
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-brand-cream/80 bg-white/5 p-3 rounded-xl border border-white/10 mb-6">
              <Check className="w-4 h-4 text-brand-orange shrink-0" />
              <span>Preuzimanje u poslovnici ili dostava na adresu.</span>
            </div>

            <button
              onClick={handleModalClose}
              className="w-full py-3.5 rounded-xl orange-gradient text-white text-xs font-black uppercase tracking-wider"
            >
              U redu, nastavi
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
