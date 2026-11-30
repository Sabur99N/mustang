
import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MissionSection } from './components/MissionSection';
import { GarageSection } from './components/GarageSection';
import { ProductDetails } from './components/ProductDetails';
import { VideoClip } from './components/VideoClip';
import { CustomizerSection } from './components/CustomizerSection';
import { MaterialTech } from './components/MaterialTech';
import { TestDrive } from './components/TestDrive';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { CinematicLayer } from './components/Scene3D';
import { CinematicProvider, defaultCinematicState } from './context/CinematicContext';
import Lenis from '@studio-freight/lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cinematicRef = useRef({ ...defaultCinematicState });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add('lenis', 'lenis-smooth');
    const timer = setTimeout(() => setIsLoading(false), 1600);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.8,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
      clearTimeout(timer);
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      const s = cinematicRef.current;

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: scrollRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
        },
      });

      // Hero — cinematic side profile
      master.to(s, {
        cameraX: 0.2, cameraY: 1.15, cameraZ: 6.2,
        lookAtX: 0, lookAtY: 0.55, lookAtZ: 0,
        carRotY: -Math.PI / 2,
        carPosX: 0, carPosZ: 0,
        fov: 30, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 0);

      // About — 3/4 front
      master.to(s, {
        cameraX: 3.6, cameraY: 1.5, cameraZ: 4.2,
        lookAtX: 0, lookAtY: 0.5, lookAtZ: 0,
        carRotY: -Math.PI / 4.5,
        carPosX: 0.35, carPosZ: 0,
        fov: 34, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 1);

      // Mission — low hero
      master.to(s, {
        cameraX: 2.2, cameraY: 0.85, cameraZ: 4.8,
        lookAtX: 0, lookAtY: 0.55, lookAtZ: 0,
        carRotY: -Math.PI / 7,
        carPosX: -0.15, carPosZ: 0.1,
        fov: 36, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 2);

      // Garage — interactive
      master.to(s, {
        cameraX: 3.2, cameraY: 1.6, cameraZ: 5.2,
        lookAtX: 0, lookAtY: 0.45, lookAtZ: 0,
        carRotY: 0,
        carPosX: 0, carPosZ: 0,
        fov: 38, enableOrbit: 1,
        duration: 1, ease: 'none',
      }, 3);

      // Product details
      master.to(s, {
        cameraX: 2.1, cameraY: 1.05, cameraZ: 3.1,
        lookAtX: 0.15, lookAtY: 0.52, lookAtZ: 0,
        carRotY: Math.PI / 9,
        carPosX: 0.45, carPosZ: -0.15,
        fov: 31, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 4);

      // Video
      master.to(s, {
        cameraX: 5.5, cameraY: 2.2, cameraZ: 3.4,
        lookAtX: 0, lookAtY: 0.4, lookAtZ: 0,
        carRotY: -Math.PI / 3.2,
        carPosX: -0.25, carPosZ: 0.25,
        fov: 40, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 5);

      // Customizer — side showcase
      master.to(s, {
        cameraX: 4.8, cameraY: 1.35, cameraZ: 1.1,
        lookAtX: 0, lookAtY: 0.48, lookAtZ: 0,
        carRotY: -Math.PI / 2,
        carPosX: 0, carPosZ: 0,
        fov: 33, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 6);

      // Material
      master.to(s, {
        cameraX: 0.4, cameraY: 0.95, cameraZ: 5.2,
        lookAtX: 0, lookAtY: 0.5, lookAtZ: 0,
        carRotY: 0,
        carPosX: 0.15, carPosZ: 0,
        fov: 35, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 7);

      // Footer exit
      master.to(s, {
        cameraX: -3.8, cameraY: 1.8, cameraZ: -3.2,
        lookAtX: 0, lookAtY: 0.45, lookAtZ: 0,
        carRotY: Math.PI / 2,
        carPosX: 0, carPosZ: 0,
        fov: 36, enableOrbit: 0,
        duration: 1, ease: 'none',
      }, 8);
    }, scrollRef);

    return () => ctx.revert();
  }, [isLoading]);

  return (
    <CinematicProvider cinematicRef={cinematicRef}>
      <div ref={scrollRef} className="relative min-h-screen bg-transparent">
        <AnimatePresence>
          {isLoading && (
            <motion.div
              key="preloader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              className="fixed inset-0 z-[1000] bg-[#050505] flex flex-col items-center justify-center"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: 'circInOut' }}
                className="w-48 h-px bg-[#DA0C05] origin-left"
              />
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-8 font-heading text-white text-4xl tracking-[0.35em]"
              >
                BOSS 429
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 0.6 }}
                className="mt-3 text-[10px] uppercase tracking-[0.45em] text-[#847E7E]"
              >
                Loading Studio
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <CinematicLayer />
        <CustomCursor />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <AboutSection />
          <MissionSection />
          <GarageSection />
          <ProductDetails />
          <VideoClip />
          <CustomizerSection />
          <MaterialTech />
          <TestDrive />
        </main>
        <Footer />
      </div>
    </CinematicProvider>
  );
};

export default App;
