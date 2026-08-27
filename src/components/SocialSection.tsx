import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, ExternalLink, Sparkles } from 'lucide-react';

export const SocialSection: React.FC = () => {
  const socials = [
    {
      name: 'Instagram',
      handle: '@zeks.doner',
      url: 'https://www.instagram.com/zeks.doner/',
      icon: Instagram,
      color: 'from-pink-600/30 to-purple-600/30',
      border: 'border-pink-500/30',
      description: 'Dnevne priče, novi objekti, sočni doner snimci i specijalne akcije.',
      tag: 'Zvanični Profil',
    },
    {
      name: 'Facebook',
      handle: 'Žeks Döner',
      url: 'https://www.facebook.com/zeks.doner/?locale=hr_HR',
      icon: Facebook,
      color: 'from-blue-600/30 to-indigo-600/30',
      border: 'border-blue-500/30',
      description: 'Zvanične objave, otvaranja novih poslovnica i informacije o proizvodnji.',
      tag: 'Zvanična Stranica',
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-brand-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-brand-orange/30 text-brand-orange text-xs font-black uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Društvene Mreže</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-6xl text-white uppercase tracking-tight">
            PRATI <span className="orange-gradient-text">ŽEKSA.</span>
          </h2>
          <p className="text-brand-cream/70 text-sm sm:text-base mt-3">
            Budi u toku sa najnovijim ponudama, novim lokacijama i street-food energijom.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {socials.map((soc) => {
            const Icon = soc.icon;
            return (
              <motion.a
                key={soc.name}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6, scale: 1.02 }}
                className={`rounded-3xl p-8 glass-card border ${soc.border} bg-gradient-to-br ${soc.color} flex flex-col justify-between group transition-all duration-300 shadow-2xl`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-[10px] font-black uppercase px-3 py-1 rounded-full bg-white/10 text-white border border-white/10">
                      {soc.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-wide mb-1">
                    {soc.name}
                  </h3>
                  <div className="text-sm font-bold text-brand-amber mb-4">{soc.handle}</div>
                  <p className="text-xs text-brand-cream/80 leading-relaxed">{soc.description}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-black uppercase tracking-wider text-white">
                  <span>Posjeti Zvanični Profil</span>
                  <ExternalLink className="w-4 h-4 text-brand-orange group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
