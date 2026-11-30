
import React from 'react';
import { motion } from 'framer-motion';

export const VideoClip: React.FC = () => {
  return (
    <section className="py-20 bg-transparent relative">
      <div className="container mx-auto px-6 md:px-12 relative group cursor-pointer overflow-hidden rounded-xl">
        <div className="w-full aspect-video bg-black/30 backdrop-blur-sm border border-white/5 flex items-center justify-center relative">
          <div className="text-center z-10">
            <p className="text-[#DA0C05] text-xs uppercase tracking-[0.5em] mb-2">1969</p>
            <p className="text-white text-4xl font-heading uppercase">Boss 429</p>
            <p className="text-[#424242] text-xs uppercase tracking-widest mt-2">Cinematic Experience</p>
          </div>
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30"
            >
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2" />
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-6 right-10 text-white text-[10px] uppercase tracking-widest opacity-50">
          Boss 429 — Film
        </div>
      </div>
    </section>
  );
};
