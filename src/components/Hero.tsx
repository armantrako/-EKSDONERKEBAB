import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Flame,
  MapPin,
  ChevronDown,
  Award,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';

interface HeroProps {
  onOpenOrderModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrderModal }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Subtle 3D tilt on hero card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 14, y: -y * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] pt-32 pb-20 lg:pt-40 lg:pb-32 flex items-center justify-center overflow-hidden bg-noise"
    >
      {/* Ambient background glows & mesh */}
      <motion.div
        style={{ y: yBackground }}
        className="absolute inset-0 pointer-events-none -z-10"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[850px] h-[550px] bg-gradient-to-tr from-brand-orange/20 via-brand-amber/15 to-transparent rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-flame/10 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-10 w-80 h-80 bg-brand-amber/10 rounded-full blur-[100px]" />
      </motion.div>

      <motion.div
        style={{ opacity: opacityFade }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Kinetic Typography & Copy */}
          <div className="lg:col-span-7 flex flex-col items-start z-10 text-left">
            {/* Top pill badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 mb-6 group cursor-default"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-cream/90">
                Pravi Domaći Doner • Mostar 2014
              </span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-brand-orange text-white">
                BiH Vrhunski Brend
              </span>
            </motion.div>

            {/* Giant Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase leading-[0.92] text-white"
            >
              NEŠTO <br />
              <span className="orange-gradient-text text-glow">OZBILJNO</span> <br />
              SE ZAVRTI.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-brand-cream/80 max-w-xl font-normal leading-relaxed"
            >
              Pravi doner. Prava priča. Od malog mostarskog kioska 2014. do vlastite industrijske
              proizvodnje u Mostaru sa 6 tona hercegovačkog mesa dnevno.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <a
                href="#meni"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl orange-gradient text-white font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-brand-orange/30 hover:shadow-brand-orange/60 hover:scale-105 active:scale-95 transition-all duration-300 group"
              >
                <span>Pogledaj Meni</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#lokacije"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl glass-card hover:bg-white/10 text-white font-bold text-sm uppercase tracking-wider border border-white/15 transition-all duration-300 hover:border-brand-orange/50"
              >
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>Pronađi Lokaciju</span>
              </a>

              <button
                onClick={onOpenOrderModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-brand-amber font-bold text-xs uppercase tracking-wider border border-brand-amber/30 transition-all duration-300"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Složi Svoj Doner</span>
              </button>
            </motion.div>

            {/* Quick Metrics Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-12 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-lg"
            >
              <div>
                <div className="font-display font-black text-2xl sm:text-3xl text-white">6T</div>
                <div className="text-[11px] uppercase tracking-wider text-brand-muted font-bold">
                  Mesa Dnevno
                </div>
              </div>
              <div>
                <div className="font-display font-black text-2xl sm:text-3xl text-brand-orange">
                  90%
                </div>
                <div className="text-[11px] uppercase tracking-wider text-brand-muted font-bold">
                  Hercegovina
                </div>
              </div>
              <div>
                <div className="font-display font-black text-2xl sm:text-3xl text-white">320+</div>
                <div className="text-[11px] uppercase tracking-wider text-brand-muted font-bold">
                  Zaposlenih
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Interactive Doner Showcase & Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Rotating Starburst Element */}
            <div className="absolute -top-10 -right-6 w-28 h-28 sm:w-36 sm:h-36 pointer-events-none z-20 animate-spin-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-amber opacity-80">
                <path
                  fill="currentColor"
                  d="M50 0 L58 35 L93 20 L73 50 L100 65 L65 73 L70 100 L45 77 L20 95 L30 63 L0 50 L32 37 L15 10 L43 25 Z"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-center">
                <span className="font-display font-black text-[10px] sm:text-xs text-brand-darker uppercase leading-tight font-extrabold rotate-12">
                  100%<br />HERCEG.
                </span>
              </div>
            </div>

            {/* 3D Interactive Image Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
              className="relative w-full max-w-md aspect-square sm:aspect-[4/4.5] rounded-3xl p-4 sm:p-6 glass-card border border-white/20 shadow-2xl shadow-black/80 transition-transform duration-200 ease-out group overflow-hidden"
            >
              {/* Subtle inner glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-brand-orange/15 via-transparent to-black/60 pointer-events-none" />

              {/* Main Doner Photo */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner bg-brand-dark">
                <img
                  src="/assets/hero-doner.jpg"
                  alt="Žeks Doner Kebab Sočno Hercegovačko Meso"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-108"
                />

                {/* Floating Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-darker/90 via-transparent to-black/20" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-card border border-white/15 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-brand-orange fill-brand-orange" />
                        <span className="font-display font-black text-sm uppercase text-white tracking-wider">
                          Teleći & Pileći Kebab
                        </span>
                      </div>
                      <p className="text-[11px] text-brand-cream/70 mt-0.5">
                        Svježe pečeno na rotirajućem ražnju
                      </p>
                    </div>
                    <span className="font-display font-black text-lg text-brand-amber">
                      od 8,00 KM
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Sticker 1: 100% HALAL */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-3 left-6 z-20 px-3.5 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-950/40 border border-emerald-300/40 flex items-center gap-1.5 -rotate-6"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% HALAL</span>
              </motion.div>

              {/* Floating Sticker 2: SINCE 2014 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute top-1/3 -left-5 z-20 px-3 py-1.5 rounded-xl bg-brand-orange text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-brand-orange/40 border border-white/30 rotate-6"
              >
                <span>EST. 2014</span>
              </motion.div>

              {/* Floating Sticker 3: VEMATO MOSTAR */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-2/3 -right-4 z-20 px-3.5 py-1.5 rounded-xl glass-card text-brand-cream text-[11px] font-black uppercase tracking-wider shadow-xl border border-brand-amber/40 flex items-center gap-1.5 -rotate-3"
              >
                <Award className="w-3.5 h-3.5 text-brand-amber" />
                <span>IFS & HACCP</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <a
        href="#meni"
        aria-label="Skroluj do menija"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-brand-muted hover:text-brand-orange transition-colors duration-300 group"
      >
        <span className="text-[10px] font-bold uppercase tracking-widest">Meni & Ponuda</span>
        <ChevronDown className="w-4 h-4 animate-bounce group-hover:text-brand-orange" />
      </a>
    </section>
  );
};
