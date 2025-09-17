import React, { useState, Children } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TruckIcon, ShipIcon, PlaneIcon, WarehouseIcon, BoxesIcon, GlobeIcon, ArrowRightIcon } from 'lucide-react';
const services = [{
  icon: <TruckIcon size={32} />,
  title: 'Road Transport',
  description: 'Nationwide coverage with our extensive fleet of modern vehicles for reliable delivery.',
  color: 'from-[#FF3A3A] to-[#D10000]'
}, {
  icon: <ShipIcon size={32} />,
  title: 'Ocean Freight',
  description: 'International shipping solutions with comprehensive port-to-port services.',
  color: 'from-[#3B82F6] to-[#1D4ED8]'
}, {
  icon: <PlaneIcon size={32} />,
  title: 'Air Freight',
  description: 'Express air cargo services for time-sensitive deliveries across the globe.',
  color: 'from-[#8B5CF6] to-[#6D28D9]'
}, {
  icon: <WarehouseIcon size={32} />,
  title: 'Warehousing',
  description: 'State-of-the-art storage facilities with inventory management systems.',
  color: 'from-[#EC4899] to-[#BE185D]'
}, {
  icon: <BoxesIcon size={32} />,
  title: 'Project Cargo',
  description: 'Specialized handling for oversized and heavy-lift cargo transportation.',
  color: 'from-[#F97316] to-[#C2410C]'
}, {
  icon: <GlobeIcon size={32} />,
  title: 'Global Logistics',
  description: 'End-to-end supply chain solutions for international trade and commerce.',
  color: 'from-[#10B981] to-[#047857]'
}];
export function Services() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const {
    ref,
    inView
  } = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      y: 20,
      opacity: 0
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };
  return <section className="py-24 bg-white" id="services">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span className="inline-block px-3 py-1 text-sm font-semibold text-[#FF3A3A] bg-[#FFEBEB] rounded-full mb-4" initial={{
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
            Our Services
          </motion.span>
          <motion.h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.2
        }}>
            Comprehensive Logistics Solutions
          </motion.h2>
          <motion.p className="text-gray-600" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.5,
          delay: 0.3
        }}>
            From road transportation to global supply chain management, we offer
            end-to-end logistics services tailored to your business needs.
          </motion.p>
        </div>
        <motion.div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
          {services.map((service, index) => <motion.div key={index} variants={itemVariants} className="group" onMouseEnter={() => setActiveIndex(index)} onMouseLeave={() => setActiveIndex(null)}>
              <div className="relative h-full bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                {/* Animated background */}
                <motion.div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} initial={false} animate={activeIndex === index ? {
              opacity: 0.05
            } : {
              opacity: 0
            }} />
                {/* Container opening animation */}
                <motion.div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#FF3A3A] to-transparent" initial={{
              scaleX: 0,
              opacity: 0
            }} animate={activeIndex === index ? {
              scaleX: 1,
              opacity: 1
            } : {
              scaleX: 0,
              opacity: 0
            }} transition={{
              duration: 0.3
            }} />
                <div className="p-6 relative z-10">
                  <div className="mb-4">
                    <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white bg-gradient-to-r ${service.color}`}>
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-[#0F172A] mb-3 group-hover:text-[#FF3A3A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="flex items-center text-[#FF3A3A] font-medium">
                    <span>Learn more</span>
                    <motion.div className="ml-2" animate={activeIndex === index ? {
                  x: 5
                } : {
                  x: 0
                }} transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 10
                }}>
                      <ArrowRightIcon size={16} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
}