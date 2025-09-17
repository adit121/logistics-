import React, { useEffect, Children } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
const milestones = [{
  year: 1991,
  title: 'Foundation',
  description: 'Jagdamba Logistics was founded with just 3 trucks in Mumbai.'
}, {
  year: 1998,
  title: 'Regional Expansion',
  description: 'Expanded operations to cover all major cities in Western India.'
}, {
  year: 2005,
  title: 'Pan-India Network',
  description: 'Established presence across all Indian states with 20+ branches.'
}, {
  year: 2012,
  title: 'Technology Integration',
  description: 'Launched digital tracking system and fleet management platform.'
}, {
  year: 2018,
  title: 'International Operations',
  description: 'Started international freight forwarding services to 15+ countries.'
}, {
  year: 2023,
  title: 'Next-Gen Logistics',
  description: 'Implemented AI-driven logistics solutions and green initiatives.'
}];
export function Journey() {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false
  });
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };
  const truckVariants = {
    hidden: {
      x: 0
    },
    visible: {
      x: '100%',
      transition: {
        duration: 3,
        ease: 'easeInOut',
        delay: 0.5
      }
    }
  };
  return <section className="py-24 bg-gradient-to-b from-[#FFF5F5] to-white overflow-hidden">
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
            Our Journey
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
            Three Decades of Logistics Excellence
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
            From humble beginnings to becoming India's leading logistics
            provider, our journey has been defined by innovation and excellence.
          </motion.p>
        </div>
        <div ref={ref} className="relative mt-20">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#FFEBEB] via-[#FF3A3A] to-[#FFEBEB] transform -translate-y-1/2" />
          {/* Animated Truck */}
          <motion.div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10" variants={truckVariants} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <div className="bg-[#0F172A] p-2 rounded-full shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 17h4V5H2v12h3" />
                <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" />
                <circle cx="7.5" cy="17.5" r="2.5" />
                <circle cx="17.5" cy="17.5" r="2.5" />
              </svg>
            </div>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8" variants={containerVariants} initial="hidden" animate={controls}>
            {milestones.map((milestone, index) => <motion.div key={index} variants={itemVariants} className={`${index % 2 === 0 ? 'md:mt-16' : 'md:mb-16'}`}>
                <div className="relative">
                  {/* Dot on Timeline */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-10 md:-translate-y-14 z-10">
                    <motion.div className="w-6 h-6 rounded-full bg-[#FF3A3A] border-4 border-white shadow-lg" whileHover={{
                  scale: 1.2
                }} />
                  </div>
                  {/* Year Badge */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-24 md:-translate-y-28">
                    <motion.div className="bg-[#0F172A] text-white px-4 py-1 rounded-full font-bold shadow-lg" whileHover={{
                  y: -5
                }} transition={{
                  type: 'spring',
                  stiffness: 300
                }}>
                      {milestone.year}
                    </motion.div>
                  </div>
                  {/* Content Card */}
                  <motion.div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100" whileHover={{
                y: -5,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
              }}>
                    <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </motion.div>
                </div>
              </motion.div>)}
          </motion.div>
        </div>
      </div>
    </section>;
}