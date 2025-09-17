import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
export function FounderMessage() {
  return <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div className="w-full md:w-1/2 mb-10 md:mb-0 md:pr-10" initial={{
          opacity: 0,
          x: -50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.7
        }}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 w-24 h-24 bg-[#E6F7FF] rounded-full opacity-50" />
              <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-[#E6F7FF] rounded-full opacity-30" />
              <div className="relative z-10 overflow-hidden rounded-xl shadow-2xl">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80" alt="Founder of Jagdamba Logistics" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
            </div>
          </motion.div>
          <motion.div className="w-full md:w-1/2" initial={{
          opacity: 0,
          x: 50
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.7
        }}>
            <span className="inline-block px-3 py-1 text-sm font-semibold text-[#FF3A3A] bg-[#FFEBEB] rounded-full mb-4">
              Founder's Message
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-6">
              Building India's Logistics Future
            </h2>
            <div className="mb-8 text-gray-600 leading-relaxed">
              <TypeAnimation sequence={['When I founded Jagdamba Logistics in 1991, I envisioned creating not just a transportation company, but a comprehensive logistics ecosystem that would transform how goods move across India.', 1000]} wrapper="p" speed={70} className="mb-4" />
              <p className="mb-4">
                Over three decades later, I'm proud to say that we've built one
                of India's most reliable logistics networks, combining
                cutting-edge technology with the human touch that business
                relationships truly need.
              </p>
              <p>
                As we look to the future, our commitment to innovation,
                sustainability, and customer satisfaction remains unwavering. We
                invite you to experience the Jagdamba difference.
              </p>
            </div>
            <div className="flex items-center">
              <div>
                <p className="font-bold text-[#0F172A] text-lg">Rajesh Kumar</p>
                <p className="text-gray-500">Founder & Chairman</p>
              </div>
              <motion.div className="ml-6" initial={{
              opacity: 0
            }} whileInView={{
              opacity: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.7,
              delay: 1
            }}>
                <svg width="120" height="60" viewBox="0 0 120 60" className="text-[#0F172A]">
                  <motion.path d="M10,30 C20,10 30,40 40,20 C50,10 60,40 70,25 C80,10 90,30 100,20 C110,30 115,20 120,25" fill="transparent" stroke="currentColor" strokeWidth="2" initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 1.5,
                  delay: 1.5
                }} />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}