import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Award, MapPin, Globe, Sparkles } from 'lucide-react';

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

const AnimatedNumber: React.FC<CounterProps> = ({ value, suffix = '', prefix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!inView) return;

    const duration = 1800; // ms
    const startTime = performance.now();

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * value));

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(updateCounter);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

export const StatsSection: React.FC = () => {
  const stats = [
    {
      num: 2014,
      suffix: '',
      label: 'POČETAK',
      subtext: 'Prvi kiosk u Mostaru',
      icon: Sparkles,
      color: 'text-white',
    },
    {
      num: 320,
      suffix: '+',
      label: 'ZAPOSLENIH',
      subtext: 'U Žeks Doneru (+80 Vemato)',
      icon: Users,
      color: 'text-brand-orange',
    },
    {
      num: 6,
      suffix: ' T',
      label: 'MESA DNEVNO',
      subtext: 'Vlastita prerada i standard',
      icon: Award,
      color: 'text-brand-amber',
    },
    {
      num: 90,
      suffix: '%',
      label: 'HERCEGOVINA',
      subtext: 'Domaće porijeklo mesa',
      icon: TrendingUp,
      color: 'text-emerald-400',
    },
    {
      num: 16,
      suffix: '+',
      label: 'GRADOVA BIH',
      subtext: 'Mreža lokacija i objekata',
      icon: MapPin,
      color: 'text-white',
    },
    {
      num: 6,
      suffix: '',
      label: 'TRŽIŠTA U REGIJI',
      subtext: 'BiH, HR, SRB, MNE, KOS, NMK',
      icon: Globe,
      color: 'text-brand-orange',
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-brand-surface/70 border-y border-white/10">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand-orange/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center p-4 rounded-2xl glass-card border border-white/5 hover:border-brand-orange/30 transition-all duration-300 group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-brand-orange/20 transition-colors">
                  <Icon className="w-4 h-4 text-brand-orange" />
                </div>
                <div className={`font-display font-black text-3xl sm:text-4xl lg:text-5xl ${stat.color} tracking-tight`}>
                  <AnimatedNumber value={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-[11px] font-black uppercase tracking-wider text-white mt-2">
                  {stat.label}
                </div>
                <div className="text-[10px] text-brand-muted mt-1 leading-snug">
                  {stat.subtext}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
