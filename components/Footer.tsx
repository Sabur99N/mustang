
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-20 bg-[#050505] py-24 md:py-28 border-t border-white/8 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-16 items-end">
          <div className="md:col-span-4 flex flex-col items-center md:items-start order-2 md:order-1">
            <div className="w-full max-w-[280px] mb-8 panel p-7 text-center">
              <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.45em] mb-2">1969</p>
              <p className="text-white text-4xl font-heading uppercase">Boss 429</p>
              <p className="text-[#5c5854] text-[10px] uppercase tracking-widest mt-2">Ford Mustang</p>
            </div>
            <div className="flex gap-3">
              {['FB', 'TW', 'IG', 'YT'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 border border-white/10 flex items-center justify-center text-[10px] text-[#847E7E] hover:border-[#DA0C05] hover:text-[#DA0C05] transition-all"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-8 order-1 md:order-2">
            <h4 className="text-[#DA0C05] text-3xl md:text-4xl font-heading uppercase mb-6">Contact us</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <p className="text-[#847E7E] text-xs leading-relaxed uppercase tracking-[0.18em]">
                Questions about the Boss 429 or our classic Mustang collection? Our team is ready to help.
              </p>
              <div className="space-y-3 text-white text-xs uppercase tracking-widest font-semibold">
                <p>(123) 456-678-90</p>
                <p className="text-[#DA0C05]">Boss429Mustang@gmail.com</p>
                <p>Kyiv city, Shevchenko Avenue 1a</p>
              </div>
            </div>

            <div className="mt-14 flex flex-col md:flex-row justify-between pt-8 border-t border-white/8 text-[9px] text-[#5c5854] uppercase tracking-[0.32em]">
              <p>2026 Mustang Boss 429. All rights reserved.</p>
              <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
