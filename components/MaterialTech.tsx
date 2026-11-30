
import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from './RevealText';

export const MaterialTech: React.FC = () => {
  return (
    <section className="py-40 bg-transparent relative min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-60">
          <div className="relative">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 0.05 }}
              transition={{ duration: 2, ease: 'circOut' }}
              className="text-[15vw] font-heading text-white leading-none absolute -top-10 -left-10"
            >
              429
            </motion.div>
            <RevealText text="CI" mode="chars" className="text-8xl md:text-9xl font-heading text-white relative z-10 leading-[0.8]" />
            <div className="mt-10 ml-0 md:ml-20">
              <RevealText
                text="Semi-Hemi V8 Engine"
                className="text-[#DA0C05] text-4xl font-heading uppercase leading-tight"
                delay={0.5}
              />
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="relative bg-black/20 backdrop-blur-sm border border-white/5 rounded-full aspect-square flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-white text-6xl font-heading">375</p>
              <p className="text-[#DA0C05] text-xs uppercase tracking-[0.5em] mt-2">Horsepower</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#020202] via-transparent to-transparent rounded-full" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative overflow-hidden group bg-black/20 backdrop-blur-sm border border-white/5 rounded min-h-[250px] flex items-center justify-center">
            <motion.div
              initial={{ scale: 1.4, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="text-center p-12"
            >
              <p className="text-[#DA0C05] text-xs uppercase tracking-[0.5em] mb-4">Hood Scoop</p>
              <p className="text-white/20 text-6xl font-heading">BOSS</p>
            </motion.div>
            <div className="absolute inset-0 border-r-4 border-[#DA0C05] opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="max-w-md">
            <RevealText
              text="Functional Hood Scoop feeds the 429 Hemi"
              className="text-[#DA0C05] text-5xl font-heading uppercase leading-tight"
              mode="words"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-[#424242] mt-6 text-xs tracking-[0.3em] uppercase bg-black/30 backdrop-blur-sm p-4 rounded"
            >
              Cold air induction for maximum power delivery.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};
