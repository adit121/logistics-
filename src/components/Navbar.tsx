import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MenuIcon, XIcon, PhoneIcon } from 'lucide-react';
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);
  return <>
      <motion.header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'}`} initial={{
      y: -100
    }} animate={{
      y: 0
    }} transition={{
      duration: 0.5
    }}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <motion.div className="flex-shrink-0" whileHover={{
              scale: 1.05
            }} transition={{
              type: 'spring',
              stiffness: 400,
              damping: 10
            }}>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded bg-gradient-to-r from-[#FF3A3A] to-[#0F172A] flex items-center justify-center mr-2">
                    <span className="text-white font-bold text-lg">JL</span>
                  </div>
                  <span className="text-xl font-bold text-[#0F172A]">
                    Jagdamba Logistics
                  </span>
                </div>
              </motion.div>
            </div>
            <div className="hidden md:block">
              <nav className="flex space-x-8">
                {['Home', 'Services', 'About Us', 'Network', 'Contact'].map(item => <motion.a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="relative text-[#0F172A] hover:text-[#FF3A3A] px-2 py-1 text-sm font-medium transition-colors" whileHover={{
                scale: 1.05
              }}>
                      {item}
                      <motion.div className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FF3A3A]" initial={{
                  scaleX: 0
                }} whileHover={{
                  scaleX: 1
                }} transition={{
                  duration: 0.2
                }} />
                    </motion.a>)}
              </nav>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <motion.a href="tel:+919999999999" className="flex items-center text-[#0F172A] hover:text-[#FF3A3A]" whileHover={{
              scale: 1.05
            }}>
                <PhoneIcon size={16} className="mr-2" />
                <span>+91 99999 99999</span>
              </motion.a>
              <motion.button className="bg-gradient-to-r from-[#FF3A3A] to-[#D10000] text-white px-4 py-2 rounded-md font-medium shadow-lg hover:shadow-xl transition-all" whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }}>
                Track Shipment
              </motion.button>
            </div>
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-[#0F172A] hover:text-[#00CFFF] focus:outline-none">
                {mobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>
      {/* Mobile menu */}
      <AnimateMobileMenu isOpen={mobileMenuOpen} setIsOpen={setMobileMenuOpen} />
    </>;
}
function AnimateMobileMenu({
  isOpen,
  setIsOpen
}: {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  return <motion.div className={`fixed inset-0 z-30 bg-white ${isOpen ? 'block' : 'hidden'}`} initial={{
    opacity: 0,
    x: '100%'
  }} animate={isOpen ? {
    opacity: 1,
    x: 0
  } : {
    opacity: 0,
    x: '100%'
  }} transition={{
    duration: 0.3
  }}>
      <div className="pt-24 px-4">
        <nav className="flex flex-col space-y-4">
          {['Home', 'Services', 'About Us', 'Network', 'Contact'].map(item => <motion.a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-[#0F172A] hover:text-[#00CFFF] py-2 text-lg font-medium border-b border-gray-100" whileHover={{
          x: 10
        }} onClick={() => setIsOpen(false)}>
                {item}
              </motion.a>)}
        </nav>
        <div className="mt-8 flex flex-col space-y-4">
          <motion.a href="tel:+919999999999" className="flex items-center text-[#0F172A] hover:text-[#00CFFF] py-2" whileHover={{
          x: 10
        }}>
            <PhoneIcon size={16} className="mr-2" />
            <span>+91 99999 99999</span>
          </motion.a>
          <motion.button className="bg-gradient-to-r from-[#FF3A3A] to-[#D10000] text-white px-4 py-3 rounded-md font-medium shadow-lg w-full" whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }}>
            Track Shipment
          </motion.button>
        </div>
      </div>
    </motion.div>;
}