import React from 'react';
import { motion } from 'framer-motion';
import { TruckIcon, PackageIcon, PhoneIcon } from 'lucide-react';
export function CTABanner() {
  return <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-white via-[#FFEBEB] to-[#FFD5D5] opacity-70" />
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#FF3A3A]/10 -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#FF3A3A]/10 -ml-24 -mb-24" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-6" initial={{
          opacity: 0,
          y: -20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5
        }}>
            Partner with Jagdamba Logistics – Let's Move India Together
          </motion.h2>
          <motion.p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            Experience logistics excellence with our comprehensive solutions
            tailored to your business needs. Let's build the future of Indian
            logistics together.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.3
        }}>
            <motion.button className="bg-[#0F172A] text-white px-6 py-3 rounded-md font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center w-full sm:w-auto" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <TruckIcon size={18} className="mr-2" />
              Track Now
            </motion.button>
            <motion.button className="bg-gradient-to-r from-[#00CFFF] to-[#0088cc] text-white px-6 py-3 rounded-md font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center w-full sm:w-auto" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <PackageIcon size={18} className="mr-2" />
              Request Quote
            </motion.button>
            <motion.button className="bg-gradient-to-r from-[#FF3A3A] to-[#D10000] text-white px-6 py-3 rounded-md font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center w-full sm:w-auto" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <PhoneIcon size={18} className="mr-2" />
              Contact Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>;
}