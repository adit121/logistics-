import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchIcon, XIcon, TruckIcon } from 'lucide-react';
export function FloatingCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle tracking logic here
    console.log('Tracking:', trackingNumber);
    setIsOpen(false);
  };
  return <AnimatePresence>
      {isVisible && <motion.div className="fixed bottom-6 right-6 z-50" initial={{
      opacity: 0,
      scale: 0.5
    }} animate={{
      opacity: 1,
      scale: 1
    }} exit={{
      opacity: 0,
      scale: 0.5
    }} transition={{
      duration: 0.3
    }}>
          <AnimatePresence>
            {isOpen ? <motion.div className="bg-white rounded-lg shadow-2xl p-4 border border-gray-200 w-72" initial={{
          opacity: 0,
          y: 20,
          scale: 0.8
        }} animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }} exit={{
          opacity: 0,
          y: 20,
          scale: 0.8
        }} transition={{
          duration: 0.2
        }}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-[#0F172A]">
                    Track Shipment
                  </h3>
                  <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
                    <XIcon size={18} />
                  </button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon size={16} className="text-gray-400" />
                      </div>
                      <input type="text" className="block w-full pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#FF3A3A] focus:border-transparent outline-none text-sm" placeholder="Enter tracking number" value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} />
                    </div>
                  </div>
                  <motion.button type="submit" className="w-full bg-gradient-to-r from-[#FF3A3A] to-[#D10000] text-white py-2 rounded-md font-medium" whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }}>
                    Track Now
                  </motion.button>
                </form>
              </motion.div> : <motion.button onClick={() => setIsOpen(true)} className="bg-gradient-to-r from-[#FF3A3A] to-[#D10000] w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white" whileHover={{
          scale: 1.1
        }} whileTap={{
          scale: 0.9
        }}>
                <TruckIcon size={24} />
              </motion.button>}
          </AnimatePresence>
        </motion.div>}
    </AnimatePresence>;
}