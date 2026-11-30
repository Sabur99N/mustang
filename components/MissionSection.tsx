
import React from 'react';
import { motion } from 'framer-motion';
import { RevealText } from './RevealText';

export const MissionSection: React.FC = () => {
  return (
    <section className="py-28 md:py-36 px-6 md:px-12 relative min-h-[80vh] flex items-center">
      <div className="container mx-auto">
        <div className="max-w-4xl">
          <RevealText
            text="Everything We do"
            mode="chars"
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-white leading-none block"
            tag="h2"
          />
          <RevealText
            text="is driven by You"
            mode="words"
            className="text-5xl md:text-7xl lg:text-8xl font-heading text-[#DA0C05] leading-none mb-12 block"
            tag="h2"
            delay={0.35}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[#9a9490] text-sm md:text-base leading-relaxed panel p-5 md:p-6"
            >
              The Boss 429 wasn&apos;t built for the showroom — it was engineered to dominate the
              track. Kar Kraft modified each Mustang to fit the massive semi-hemi engine.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="text-[#9a9490] text-sm md:text-base leading-relaxed panel p-5 md:p-6"
            >
              With its distinctive hood scoop, trunk-mounted battery, and modified front suspension,
              the Boss 429 remains the most coveted Mustang ever produced.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};
