
import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { RevealText } from './RevealText';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        y: 60,
        opacity: 0.35,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen pt-24 flex flex-col items-center overflow-hidden"
    >
      <div
        ref={textRef}
        className="absolute top-[7%] w-full text-center z-10 pointer-events-none select-none px-4"
      >
        <RevealText
          text="FORD MUSTANG"
          mode="chars"
          className="text-[17vw] md:text-[15vw] leading-none text-[#F5F0EA] font-heading uppercase opacity-75 tracking-tighter"
          tag="h1"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="text-[#DA0C05] text-xs md:text-sm uppercase tracking-[0.55em] mt-3 font-semibold"
        >
          Boss 429 — 1969
        </motion.p>
      </div>

      <div className="relative z-20 w-full min-h-[52vh] md:min-h-[58vh] mt-[16vh] pointer-events-none" aria-hidden />

      <div className="container mx-auto px-6 md:px-12 pb-16 mt-auto grid grid-cols-1 md:grid-cols-12 gap-8 relative z-30">
        <div className="md:col-span-5 flex items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.9 }}
            className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-[#847E7E]"
          >
            <span className="w-8 h-px bg-[#DA0C05]" />
            Scroll to explore
          </motion.div>
        </div>
        <div className="md:col-span-7 md:col-start-6 space-y-5">
          <RevealText
            text="The legend reborn"
            className="text-[#DA0C05] text-3xl md:text-4xl font-heading uppercase"
            tag="h3"
            delay={1.5}
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.7 }}
            className="text-[#9a9490] text-sm md:text-base leading-relaxed max-w-xl panel p-5 md:p-6"
          >
            We celebrate the golden era of American muscle — the 1969 Ford Mustang Boss 429,
            a NASCAR homologation legend with only 859 units ever produced.
          </motion.p>
        </div>
      </div>
    </section>
  );
};
