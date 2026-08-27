import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, MessageSquare, X, AlertCircle } from 'lucide-react';
import { triggerDonerConfetti } from '../utils/confetti';
import { ContactFormData } from '../types';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate fast client-side submission
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      triggerDonerConfetti();
    }, 600);
  };

  const handleCloseModal = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      message: '',
    });
  };

  return (
    <section id="kontakt" className="py-24 sm:py-32 relative overflow-hidden bg-brand-surface/40">
      {/* Glow */}
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Stupite u Kontakt</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            PIŠITE <span className="orange-gradient-text">ŽEKSU.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-2">
            Pohvale, upiti za distribuciju, franšize ili prijedlozi novih lokacija.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="rounded-3xl p-6 sm:p-10 glass-card border border-white/15 relative overflow-hidden shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-cream mb-2">
                  Ime i Prezime *
                </label>
                <input
                  type="text"
                  required
                  placeholder="npr. Amar Hadžić"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card border border-white/15 text-sm text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-cream mb-2">
                  Email Adresa *
                </label>
                <input
                  type="email"
                  required
                  placeholder="npr. amar@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card border border-white/15 text-sm text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-cream mb-2">
                  Broj Telefona
                </label>
                <input
                  type="tel"
                  placeholder="npr. 061 123 456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card border border-white/15 text-sm text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors"
                />
              </div>

              {/* City */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-cream mb-2">
                  Grad
                </label>
                <input
                  type="text"
                  placeholder="npr. Sarajevo / Mostar / Zenica"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl glass-card border border-white/15 text-sm text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-cream mb-2">
                Vaša Poruka *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Napišite svoju poruku ili pitanje ovdje..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl glass-card border border-white/15 text-sm text-white placeholder:text-brand-muted focus:outline-none focus:border-brand-orange transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl orange-gradient text-white font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-brand-orange/30 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <span className="inline-block animate-spin">⏳</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    <span>POŠALJI PORUKU</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-md rounded-3xl p-8 glass-card border border-brand-orange/50 shadow-2xl bg-brand-darker text-center"
            >
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 rounded-full glass-card text-brand-muted hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="font-display font-black text-2xl text-white uppercase mb-2">
                HVALA VAM NA JAVLJANJU!
              </h3>

              <p className="text-xs text-emerald-400 font-semibold mb-3">
                Vaša poruka je uspješno zaprimljena.
              </p>

              <div className="p-4 rounded-2xl bg-brand-orange/10 border border-brand-orange/30 text-xs text-brand-cream/80 my-4 text-left space-y-1">
                <p>
                  <strong>Pošiljalac:</strong> {formData.fullName} ({formData.email})
                </p>
                {formData.phone && (
                  <p>
                    <strong>Telefon:</strong> {formData.phone}
                  </p>
                )}
                {formData.city && (
                  <p>
                    <strong>Grad:</strong> {formData.city}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-brand-cream/80 bg-white/5 p-3 rounded-xl border border-white/10 mb-6">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Naš tim će vam odgovoriti u najkraćem mogućem roku.</span>
              </div>

              <button
                onClick={handleCloseModal}
                className="w-full py-3 rounded-xl orange-gradient text-white text-xs font-black uppercase tracking-wider"
              >
                U redu, zatvori
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
