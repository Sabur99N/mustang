
import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from './RevealText';

export const GarageSection: React.FC = () => {
  return (
    <section id="features" className="py-24 md:py-32 relative overflow-hidden min-h-screen">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-[#DA0C05] text-[10px] uppercase tracking-[0.5em] font-semibold block mb-5"
            >
              Interactive Experience
            </motion.span>
            <RevealText
              text="The Virtual Garage"
              className="text-5xl md:text-7xl lg:text-8xl font-heading text-white uppercase leading-[0.88]"
              tag="h2"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-sm text-right hidden md:block text-[#847E7E] text-xs leading-relaxed uppercase tracking-[0.18em] panel p-4"
          >
            Drag to rotate. Scroll to zoom. Explore every angle of the Boss 429 in real time.
          </motion.p>
        </div>

        <div className="relative w-full h-[58vh] md:h-[72vh] overflow-hidden border border-white/8 group">
          <div className="absolute inset-0 z-20 pointer-events-none p-5 md:p-10 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="panel px-4 py-3">
                <div className="text-[#DA0C05] text-[10px] uppercase tracking-widest flex items-center gap-3">
                  <span className="animate-pulse w-1.5 h-1.5 rounded-full bg-[#DA0C05]" />
                  Live Studio
                </div>
              </div>
              <div className="text-[10px] text-white/25 uppercase tracking-[0.28em] text-right">
                Model 1969 · Real-time
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end gap-5">
              <div className="flex gap-6 md:gap-8">
                {[
                  { label: 'Engine', val: '429ci V8' },
                  { label: 'BHP', val: '375' },
                  { label: '0-60', val: '6.8s' },
                ].map((spec, i) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 + i * 0.08 }}
                    className="border-l border-[#DA0C05]/35 pl-3"
                  >
                    <p className="text-[#5c5854] text-[8px] uppercase tracking-widest">{spec.label}</p>
                    <p className="text-white text-base md:text-lg font-heading uppercase">{spec.val}</p>
                  </motion.div>
                ))}
              </div>

              <div className="panel px-5 py-2.5 text-[10px] text-white/45 uppercase tracking-[0.2em]">
                Drag to rotate · Scroll to zoom
              </div>
            </div>
          </div>

          <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-[#DA0C05]/25 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-[#DA0C05]/25 pointer-events-none" />
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h4 className="text-white font-heading text-3xl uppercase">Hemi</h4>
            <p className="text-[#5c5854] text-[10px] uppercase tracking-widest mt-1">Semi-Hemi Engine</p>
          </div>
          <div>
            <h4 className="text-white font-heading text-3xl uppercase">Kar Kraft</h4>
            <p className="text-[#5c5854] text-[10px] uppercase tracking-widest mt-1">Hand Assembled</p>
          </div>
        </div>
      </div>
    </section>
  );
};
