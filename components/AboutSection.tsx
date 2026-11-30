
import React from 'react';
import { RevealText } from './RevealText';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-us" className="min-h-screen py-28 md:py-36 px-6 md:px-10 relative">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
        <div className="md:col-span-7 flex flex-col justify-center">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-[#DA0C05] text-xs uppercase tracking-[0.4em] mb-5 font-semibold"
          >
            Our Philosophy
          </motion.span>
          <RevealText
            text="Everything we do is driven by You"
            className="text-5xl md:text-7xl lg:text-8xl text-white font-heading mb-10 max-w-4xl uppercase leading-[0.92]"
            tag="h2"
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="text-[#9a9490] text-base md:text-lg leading-relaxed max-w-2xl font-light panel p-5 md:p-6"
          >
            A project dedicated to the enthusiast. The 1969 Boss 429 was Ford&apos;s answer to
            the muscle car wars — hand-assembled with a 429 cubic inch V8 pushing 375 horsepower
            through a four-speed manual transmission.
          </motion.p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              {
                title: 'Heritage',
                text: 'Born in 1969 for NASCAR homologation — only 859 Boss 429 Mustangs ever built.',
              },
              {
                title: 'Performance',
                text: '429ci V8 Hemi engine — 375 HP, 450 lb-ft torque, 0-60 in 6.8 seconds.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 + i * 0.12 }}
              >
                <h4 className="text-white text-3xl font-heading mb-3 uppercase">{item.title}</h4>
                <p className="text-[#5c5854] text-xs leading-relaxed tracking-[0.18em] uppercase">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="md:col-span-5 relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[3/4] panel overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <p className="text-white/15 text-7xl md:text-8xl font-heading">429</p>
              <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.5em] mt-2">Cubic Inches</p>
            </div>
            <div className="absolute bottom-8 left-8 text-[10px] text-[#DA0C05] uppercase tracking-[0.4em]">
              Boss 429 / 1969
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
