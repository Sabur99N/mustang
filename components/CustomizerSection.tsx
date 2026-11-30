
import React, { useState } from 'react';
import { paintStore } from '../lib/paintStore';

const COLORS = [
  { name: 'Raven Black', hex: '#0a0a0a' },
  { name: 'Boss Red', hex: '#DA0C05' },
  { name: 'Candy Apple Red', hex: '#B01018' },
  { name: 'Calypso Coral', hex: '#E85A4F' },
  { name: 'Grabber Orange', hex: '#E85D04' },
  { name: 'Meadowlark Yellow', hex: '#F0C400' },
  { name: 'Lime Gold', hex: '#C4B454' },
  { name: 'Highland Green', hex: '#2F4F3E' },
  { name: 'Gulfstream Aqua', hex: '#2A9D8F' },
  { name: 'Grabber Blue', hex: '#1E6BB8' },
  { name: 'Acapulco Blue', hex: '#3A6B8C' },
  { name: 'Royal Maroon', hex: '#5C1A1A' },
  { name: 'Champagne Gold', hex: '#C4A574' },
  { name: 'Wimbledon White', hex: '#F2F0E8' },
];

export const CustomizerSection: React.FC = () => {
  const [activeColor, setActiveColor] = useState(COLORS[0]);

  const applyColor = (color: (typeof COLORS)[number]) => {
    setActiveColor(color);
    paintStore.set(color.hex);
  };

  return (
    <section id="design" className="py-28 md:py-36 relative min-h-screen">
      <div className="absolute left-6 top-16 text-[14vw] font-heading text-white/[0.03] leading-none select-none pointer-events-none uppercase">
        Boss
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-5 flex flex-col justify-end">
            <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.45em] mb-4">Configurator</p>
            <h2 className="text-6xl md:text-8xl font-heading text-white mb-2 uppercase leading-none">Boss</h2>
            <h3 className="text-3xl font-heading text-white/70 mb-10 uppercase tracking-[0.2em]">429</h3>

            <div className="grid grid-cols-3 gap-6 mb-2">
              {[
                { val: '375 hp', label: 'Engine power' },
                { val: '140 mph', label: 'Top speed' },
                { val: '6.8 s', label: '0-60 mph' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl md:text-3xl text-white font-heading">{s.val}</p>
                  <p className="text-[10px] text-[#5c5854] uppercase tracking-widest mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 panel p-7 md:p-9 space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[#DA0C05] text-[10px] uppercase tracking-[0.4em] mb-1">Active Color</p>
                <p className="text-white text-2xl font-heading uppercase">{activeColor.name}</p>
              </div>
              <div
                className="w-12 h-12 rounded-full border border-white/25 shrink-0"
                style={{ backgroundColor: activeColor.hex }}
              />
            </div>

            <div>
              <h4 className="text-white text-[10px] uppercase tracking-[0.3em] mb-4">
                Body color · 1969 Retro Palette
              </h4>
              <div className="grid grid-cols-7 gap-2.5 sm:gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => applyColor(c)}
                    className={`aspect-square w-full rounded-full border-2 transition-transform ${
                      activeColor.hex === c.hex
                        ? 'border-white scale-110'
                        : 'border-white/10 opacity-75 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
              <p className="mt-3 text-[10px] text-[#5c5854] uppercase tracking-[0.2em]">
                {activeColor.name} — click a swatch to paint the Boss 429
              </p>
            </div>

            <div>
              <h4 className="text-white text-[10px] uppercase tracking-[0.3em] mb-4">1969 Models</h4>
              <div className="grid grid-cols-2 gap-3">
                {['Boss 302', 'Boss 429', 'Mach 1', 'GT'].map((model) => (
                  <div
                    key={model}
                    className={`p-4 border transition-colors ${
                      model === 'Boss 429'
                        ? 'border-[#DA0C05] bg-white/[0.03]'
                        : 'border-white/8 hover:border-white/20'
                    }`}
                  >
                    <p className="text-[10px] text-white uppercase tracking-widest mb-1">{model}</p>
                    <p className="text-[#5c5854] text-[9px] uppercase">1969</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
