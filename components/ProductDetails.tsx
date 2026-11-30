
import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from './RevealText';

const details = [
  {
    title: 'Boss 429 body design',
    desc: 'The distinctive hood scoop, flared fenders, and aggressive stance were engineered to house the massive 429 cubic inch V8. Every curve tells the story of NASCAR homologation.',
    label: 'Exterior',
  },
  {
    title: 'Racing interior',
    desc: 'A no-nonsense cockpit with bucket seats, wood-grain steering wheel, and full instrumentation — built for drivers who demanded performance without compromise.',
    label: 'Interior',
  },
  {
    title: '429 Hemi engine',
    desc: 'The semi-hemi 429 V8 delivered 375 horsepower and 450 lb-ft of torque. Hand-assembled by Kar Kraft, each engine was a masterpiece of American engineering.',
    label: 'Powertrain',
  },
];

const SpecCard: React.FC<{ label: string }> = ({ label }) => (
  <div className="relative overflow-hidden panel min-h-[260px] md:min-h-[300px] flex items-center justify-center">
    <motion.div
      initial={{ scaleX: 1 }}
      whileInView={{ scaleX: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 1.1, ease: [0.77, 0, 0.175, 1] }}
      className="absolute inset-0 bg-[#DA0C05] z-10 origin-left"
    />
    <div className="text-center p-10">
      <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.45em] mb-3">{label}</p>
      <p className="text-white/10 text-7xl md:text-8xl font-heading">429</p>
    </div>
  </div>
);

export const ProductDetails: React.FC = () => {
  return (
    <div className="space-y-40 md:space-y-52 py-16 md:py-24 overflow-hidden relative">
      <section className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="order-2 md:order-1 max-w-md">
          <RevealText text={details[0].title} className="text-[#DA0C05] text-4xl md:text-5xl font-heading uppercase mb-6" />
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-[#9a9490] text-sm md:text-base leading-relaxed panel p-5"
          >
            {details[0].desc}
          </motion.p>
        </div>
        <div className="order-1 md:order-2">
          <SpecCard label={details[0].label} />
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <SpecCard label={details[1].label} />
        </div>
        <div className="max-w-md">
          <RevealText text={details[1].title} className="text-[#DA0C05] text-4xl md:text-5xl font-heading uppercase mb-6" />
          <motion.p
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-[#9a9490] text-sm md:text-base leading-relaxed panel p-5"
          >
            {details[1].desc}
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <div className="mb-12 max-w-2xl">
          <RevealText text={details[2].title} className="text-[#DA0C05] text-5xl md:text-6xl font-heading uppercase mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-[#9a9490] text-sm md:text-base leading-relaxed panel p-5"
          >
            {details[2].desc}
          </motion.p>
        </div>
        <div className="w-full max-w-5xl">
          <SpecCard label={details[2].label} />
        </div>
      </section>
    </div>
  );
};
