import React, { useEffect, useState, Children } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { AwardIcon, TruckIcon, UsersIcon, GlobeIcon } from 'lucide-react';
interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  inView: boolean;
}
function Counter({
  end,
  suffix = '',
  prefix = '',
  duration = 2,
  inView
}: CounterProps) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    let animationFrame: number;
    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressPercent = Math.min(progress / (duration * 1000), 1);
      setCount(Math.floor(progressPercent * end));
      if (progressPercent < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };
    animationFrame = requestAnimationFrame(updateCount);
    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [end, duration, inView]);
  return <div className="font-bold text-4xl md:text-5xl text-[#0F172A]">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </div>;
}
const achievements = [{
  icon: <TruckIcon size={32} className="text-[#FF3A3A]" />,
  value: 500,
  suffix: '+',
  label: 'Fleet Size',
  description: 'Modern vehicles serving across India',
  color: 'from-[#FFEBEB] to-[#FFFFFF]'
}, {
  icon: <UsersIcon size={32} className="text-[#FF3A3A]" />,
  value: 5000,
  suffix: '+',
  label: 'Happy Clients',
  description: 'Trusted by businesses nationwide',
  color: 'from-[#FFEBEB] to-[#FFFFFF]'
}, {
  icon: <GlobeIcon size={32} className="text-[#FF3A3A]" />,
  value: 28,
  label: 'States Covered',
  description: 'Extensive network across India',
  color: 'from-[#FFEBEB] to-[#FFFFFF]'
}, {
  icon: <AwardIcon size={32} className="text-[#FF3A3A]" />,
  value: 32,
  label: 'Years of Excellence',
  description: 'Industry experience since 1991',
  color: 'from-[#FFEBEB] to-[#FFFFFF]'
}];
export function Achievements() {
  const controls = useAnimation();
  const {
    ref,
    inView
  } = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else {
      controls.start('hidden');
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
  return <section className="py-24 bg-gradient-to-b from-white to-[#f0f8ff]">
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
            Our Achievements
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
            Milestones That Define Our Journey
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
            Over three decades of excellence in logistics, setting industry
            benchmarks and delivering unparalleled service.
          </motion.p>
        </div>
        <motion.div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants} initial="hidden" animate={controls}>
          {achievements.map((achievement, index) => <motion.div key={index} variants={itemVariants} className="relative overflow-hidden">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 h-full relative z-10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br opacity-10" />
                <div className="mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-full bg-[#FFEBEB] flex items-center justify-center">
                    {achievement.icon}
                  </div>
                </div>
                <div className="relative z-10">
                  <Counter end={achievement.value} suffix={achievement.suffix || ''} inView={inView} />
                  <h3 className="text-xl font-semibold text-[#0F172A] mt-2 mb-2">
                    {achievement.label}
                  </h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full bg-gradient-to-br from-[#FF3A3A]/5 to-transparent" />
                <div className="absolute bottom-0 left-0 w-16 h-16 rounded-tr-full bg-gradient-to-tr from-[#FF3A3A]/5 to-transparent" />
              </div>
            </motion.div>)}
        </motion.div>
        {/* Achievement Badges */}
        <motion.div className="mt-16 flex flex-wrap justify-center gap-4" initial={{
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
          {['ISO 9001:2015', 'Best Logistics Provider 2022', 'Eco-Friendly Fleet', 'Digital Innovation Award'].map((badge, index) => <motion.div key={index} className="bg-white/80 backdrop-blur-sm px-5 py-3 rounded-full shadow-md border border-gray-100 flex items-center" whileHover={{
          scale: 1.05,
          boxShadow: '0 10px 25px -5px rgba(0, 207, 255, 0.1), 0 8px 10px -6px rgba(0, 207, 255, 0.1)'
        }}>
              <AwardIcon size={16} className="text-[#FF3A3A] mr-2" />
              <span className="text-sm font-medium text-[#0F172A]">
                {badge}
              </span>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
}