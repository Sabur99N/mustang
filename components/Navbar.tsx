
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'About Us', href: '#about-us' },
  { label: 'Features', href: '#features' },
  { label: 'Design', href: '#design' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-5 flex justify-between items-center transition-all duration-500 nav-glass ${
        scrolled ? 'is-scrolled' : ''
      }`}
    >
      <motion.a
        href="#"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-[#DA0C05] font-heading text-3xl md:text-4xl leading-none"
      >
        B429.
      </motion.a>

      <div className="hidden md:flex gap-12 text-[10px] tracking-[0.35em] uppercase text-[#B9B9B9]">
        {NAV_ITEMS.map((item, idx) => (
          <motion.a
            key={item.href}
            href={item.href}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * idx + 0.35, duration: 0.7 }}
            className="relative group hover:text-white transition-colors"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#DA0C05] transition-all duration-400 group-hover:w-full" />
          </motion.a>
        ))}
      </div>

      <motion.a
        href="#contact"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="px-5 md:px-7 py-2.5 border border-[#DA0C05]/35 text-[#DA0C05] text-[10px] uppercase tracking-[0.28em] hover:bg-[#DA0C05] hover:text-white transition-all duration-400"
      >
        Test Drive
      </motion.a>
    </nav>
  );
};
