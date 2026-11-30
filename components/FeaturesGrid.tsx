
import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    title: "Dynamic Body Design",
    desc: "The distinctive radiator grille, perfect hood relief, drew back sleek designs are designed for luxury connoisseurs.",
    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2072&auto=format&fit=crop"
  },
  {
    title: "V8 Engine Mastery",
    desc: "The 5-liter V8 engine offers the perfect balance of power and lowest possible carbon monoxide emissions.",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1966&auto=format&fit=crop"
  },
  {
    title: "Luxury Interior",
    desc: "The atmosphere of a racing sports car and incredible interior, which captures the attention of the car's body design.",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2070&auto=format&fit=crop"
  }
];

export const FeaturesGrid: React.FC = () => {
  return (
    <section id="features" className="py-40 bg-[#020202] border-t border-[#111]">
      <div className="container mx-auto px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 className="text-7xl font-heading text-white max-w-md uppercase leading-[0.9]">Technical Engineering</h2>
          <p className="text-[#847E7E] uppercase text-xs tracking-widest mt-6 md:mt-0">Precision. Passion. Power.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-1px bg-[#111] border border-[#111]">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative bg-[#020202] p-12 min-h-[500px] flex flex-col justify-between overflow-hidden cursor-crosshair"
            >
              <div className="z-10">
                <span className="text-[#DA0C05] text-xs font-bold mb-4 block">0{idx + 1}</span>
                <h3 className="text-4xl font-heading text-white mb-6 uppercase">{feature.title}</h3>
                <p className="text-[#847E7E] text-sm leading-relaxed max-w-xs">{feature.desc}</p>
              </div>

              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 scale-125 group-hover:scale-100 transition-transform duration-1000">
                <img src={feature.img} alt={feature.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="mt-10 z-10">
                <button className="text-[10px] uppercase tracking-widest text-[#B9B9B9] group-hover:text-[#DA0C05] transition-colors flex items-center gap-2">
                  Learn More <span className="w-4 h-[1px] bg-[#B9B9B9] group-hover:bg-[#DA0C05]"></span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
