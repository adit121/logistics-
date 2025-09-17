import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Achievements } from './components/Achievements';
import { FounderMessage } from './components/FounderMessage';
import { Journey } from './components/Journey';
import { ClientTrust } from './components/ClientTrust';
import { IndiaMap } from './components/IndiaMap';
import { CTABanner } from './components/CTABanner';
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';
import { CustomCursor } from './components/CustomCursor';
export function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);
  return <div className="relative w-full min-h-screen bg-gradient-to-b from-white to-[#FFF5F5] text-[#0F172A] overflow-hidden">
      <CustomCursor />
      <AnimatePresence>
        {isLoading ? <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-white" exit={{
        opacity: 0
      }} transition={{
        duration: 0.5
      }}>
            <motion.div className="flex flex-col items-center" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          delay: 0.2
        }}>
              <motion.div className="w-24 h-24 mb-4 relative" animate={{
            rotateY: [0, 360],
            scale: [1, 1.1, 1]
          }} transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: 'loop'
          }}>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF3A3A] to-[#0F172A] opacity-80"></div>
                <div className="absolute inset-2 bg-white rounded-md flex items-center justify-center">
                  <span className="text-xl font-bold text-[#0F172A]">JL</span>
                </div>
              </motion.div>
              <h2 className="text-xl font-medium text-[#0F172A]">
                Jagdamba Logistics
              </h2>
            </motion.div>
          </motion.div> : null}
      </AnimatePresence>
      <Navbar />
      <main className="relative">
        <Hero />
        <Services />
        <Achievements />
        <FounderMessage />
        <Journey />
        <ClientTrust />
        <IndiaMap />
        <CTABanner />
      </main>
      <Footer />
      <FloatingCTA />
    </div>;
}