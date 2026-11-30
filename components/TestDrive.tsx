
import React from 'react';
import { motion } from 'framer-motion';

export const TestDrive: React.FC = () => {
  return (
    <section id="contact" className="py-28 md:py-36 relative min-h-[80vh] border-t border-white/8">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-14 md:gap-20">
        <div className="w-full md:w-1/2 space-y-8">
          <h2 className="text-5xl md:text-7xl font-heading text-[#DA0C05] uppercase">Test drive</h2>
          <p className="text-[#847E7E] text-sm leading-relaxed max-w-md">
            Experience the raw power of the 1969 Boss 429. Schedule your drive and feel
            375 horsepower of American muscle.
          </p>
          <form
            className="space-y-8"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            {['First Name', 'Phone', 'Email'].map((label) => (
              <div key={label} className="relative group">
                <label className="sr-only" htmlFor={label.toLowerCase().replace(' ', '-')}>
                  {label}
                </label>
                <input
                  id={label.toLowerCase().replace(' ', '-')}
                  type={label === 'Email' ? 'email' : 'text'}
                  placeholder={label}
                  className="w-full bg-transparent border-b border-[#222] py-3.5 text-white placeholder-[#5c5854] focus:border-[#DA0C05] outline-none transition-all"
                />
              </div>
            ))}
            <button
              type="submit"
              className="w-full md:w-auto px-10 py-4 bg-[#DA0C05] text-white uppercase text-[10px] tracking-[0.28em] hover:bg-white hover:text-black transition-all"
            >
              Book Boss 429 Drive
            </button>
          </form>
        </div>
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="panel p-10 md:p-12 min-h-[260px] flex flex-col items-center justify-center text-center"
          >
            <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.45em] mb-3">1969</p>
            <p className="text-white text-4xl md:text-5xl font-heading uppercase">Boss 429</p>
            <p className="text-[#5c5854] text-[10px] uppercase tracking-widest mt-4">Limited to 859 units</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
