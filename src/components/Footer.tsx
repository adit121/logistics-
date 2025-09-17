import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIcon, MailIcon, MapPinIcon, FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon, ChevronRightIcon, TruckIcon } from 'lucide-react';
export function Footer() {
  return <footer className="bg-[#0F172A] text-white pt-16 pb-8 relative overflow-hidden">
      {/* Animated Highway Silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-12 opacity-20">
        <motion.div className="absolute bottom-0 left-0 w-full" initial={{
        x: '100%'
      }} animate={{
        x: '-100%'
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }}>
          <div className="flex items-end">
            <motion.div className="text-white" animate={{
            x: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200]
          }} transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}>
              <TruckIcon size={24} />
            </motion.div>
            {/* Highway dashes */}
            {Array.from({
            length: 30
          }).map((_, i) => <div key={i} className="w-12 h-0.5 bg-white mx-8" />)}
          </div>
        </motion.div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 rounded bg-gradient-to-r from-[#FF3A3A] to-white flex items-center justify-center mr-2">
                <span className="text-[#0F172A] font-bold text-lg">JL</span>
              </div>
              <span className="text-xl font-bold text-white">
                Jagdamba Logistics
              </span>
            </div>
            <p className="text-gray-300 mb-6">
              India's most reliable logistics partner since 1991. Delivering
              excellence through innovation and commitment.
            </p>
            <div className="flex space-x-4">
              <motion.a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF3A3A] transition-colors" whileHover={{
              y: -3
            }}>
                <FacebookIcon size={16} />
              </motion.a>
              <motion.a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF3A3A] transition-colors" whileHover={{
              y: -3
            }}>
                <TwitterIcon size={16} />
              </motion.a>
              <motion.a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF3A3A] transition-colors" whileHover={{
              y: -3
            }}>
                <InstagramIcon size={16} />
              </motion.a>
              <motion.a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF3A3A] transition-colors" whileHover={{
              y: -3
            }}>
                <LinkedinIcon size={16} />
              </motion.a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Network', 'Careers', 'Contact'].map((item, index) => <li key={index}>
                  <motion.a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-300 hover:text-[#FF3A3A] flex items-center" whileHover={{
                x: 5
              }}>
                    <ChevronRightIcon size={16} className="mr-2" />
                    {item}
                  </motion.a>
                </li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">
              Our Services
            </h3>
            <ul className="space-y-3">
              {['Road Transport', 'Ocean Freight', 'Air Freight', 'Warehousing', 'Project Cargo', 'Global Logistics'].map((item, index) => <li key={index}>
                  <motion.a href="#" className="text-gray-300 hover:text-[#FF3A3A] flex items-center" whileHover={{
                x: 5
              }}>
                    <ChevronRightIcon size={16} className="mr-2" />
                    {item}
                  </motion.a>
                </li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex">
                <MapPinIcon size={20} className="text-[#FF3A3A] mr-3 flex-shrink-0" />
                <span className="text-gray-300">
                  Jagdamba House, Andheri East, Mumbai, Maharashtra 400069,
                  India
                </span>
              </li>
              <li className="flex items-center">
                <PhoneIcon size={20} className="text-[#FF3A3A] mr-3 flex-shrink-0" />
                <a href="tel:+919999999999" className="text-gray-300 hover:text-[#FF3A3A]">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex items-center">
                <MailIcon size={20} className="text-[#FF3A3A] mr-3 flex-shrink-0" />
                <a href="mailto:info@jagdambalogistics.com" className="text-gray-300 hover:text-[#FF3A3A]">
                  info@jagdambalogistics.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Jagdamba Logistics. All rights
              reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-[#FF3A3A] text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-[#FF3A3A] text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-[#FF3A3A] text-sm">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>;
}