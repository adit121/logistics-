import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { SearchIcon, TruckIcon, PackageIcon } from 'lucide-react';
export function Hero() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle tracking logic here
    console.log('Tracking:', trackingNumber);
  };
  return <section className="relative w-full min-h-screen pt-20 overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 to-white/60" />
        <video autoPlay muted loop className="w-full h-full object-cover" poster="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80">
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2d73d4e809d0632b7b24f0&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      {/* 3D Elements */}
      <div className="absolute right-10 bottom-20 opacity-70 hidden lg:block">
        <motion.div initial={{
        y: 100,
        opacity: 0
      }} animate={{
        y: 0,
        opacity: 1
      }} transition={{
        duration: 1.5,
        delay: 0.5,
        repeat: Infinity,
        repeatType: 'reverse',
        repeatDelay: 2
      }}>
          <TruckIcon size={120} className="text-[#00CFFF] transform -scale-x-100" />
        </motion.div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex flex-col justify-center pt-20">
        <div className="max-w-3xl">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="mb-6">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-[#FF3A3A] bg-[#FFEBEB] rounded-full mb-4">
              Leading Logistics Since 1991
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-4">
              <span className="block">India's Most Reliable</span>
              <span className="block">
                <TypeAnimation sequence={['Logistics Partner', 2000, 'Supply Chain Solution', 2000, 'Transportation Network', 2000]} wrapper="span" speed={50} repeat={Infinity} className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] to-[#FF3A3A]" />
              </span>
            </h1>
            <p className="text-lg text-gray-600 mt-6">
              Transforming logistics with cutting-edge technology and unmatched
              reliability. Seamless supply chain solutions that drive your
              business forward.
            </p>
          </motion.div>
          <motion.div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-8" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <motion.button className="bg-gradient-to-r from-[#FF3A3A] to-[#D10000] text-white px-6 py-3 rounded-md font-medium shadow-lg hover:shadow-xl transition-all flex items-center justify-center" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              <PackageIcon size={18} className="mr-2" />
              Request Quote
            </motion.button>
            <motion.button className="bg-white text-[#0F172A] border border-[#0F172A]/20 px-6 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition-all flex items-center justify-center" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }}>
              Learn More
            </motion.button>
          </motion.div>
        </div>
        {/* Tracking Card */}
        <motion.div className="mt-16 md:mt-24 max-w-3xl w-full bg-gradient-to-r from-[#FF3A3A]/90 to-[#D10000]/90 backdrop-blur-lg rounded-xl shadow-2xl p-6 border border-[#FF6B6B]/30 relative overflow-hidden" initial={{
        opacity: 0,
        y: 50
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#FF6B6B]/20 -mr-10 -mt-10 blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/10 -ml-10 -mb-10 blur-md"></div>
          <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-white/10 blur-sm"></div>
          {/* Dotted pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-10 gap-4 h-full">
              {Array(50).fill(0).map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-white" style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}></div>)}
            </div>
          </div>
          <div className="flex items-center mb-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-3">
              <TruckIcon size={20} className="text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white">
              Track Your Shipment
            </h3>
          </div>
          <form onSubmit={handleTrack}>
            <div className="flex flex-col md:flex-row gap-4 relative z-10">
              <div className="flex-grow relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon size={18} className="text-gray-400" />
                </div>
                <input type="text" className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#FF3A3A] focus:border-transparent outline-none transition-all" placeholder="Enter your tracking number" value={trackingNumber} onChange={e => setTrackingNumber(e.target.value)} />
              </div>
              <motion.button type="submit" className="bg-[#0F172A] text-white px-6 py-3 rounded-md font-medium hover:bg-[#1E293B] transition-colors flex-shrink-0 flex items-center justify-center" whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }}>
                Track Now
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full h-auto">
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF3A3A" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#D10000" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FF6B6B" stopOpacity="0.2" />
            </linearGradient>
            <pattern id="logisticsPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 20h40M20 0v40" fill="none" stroke="#FF3A3A" strokeOpacity="0.05" strokeWidth="1" />
              <circle cx="20" cy="20" r="2" fill="#FF3A3A" fillOpacity="0.1" />
            </pattern>
          </defs>
          <path fill="url(#waveGradient)" d="M0,128L48,138.7C96,149,192,171,288,176C384,181,480,171,576,144C672,117,768,75,864,64C960,53,1056,75,1152,90.7C1248,107,1344,117,1392,122.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          <path fill="url(#logisticsPattern)" d="M0,160L48,165.3C96,171,192,181,288,186.7C384,192,480,192,576,170.7C672,149,768,107,864,101.3C960,96,1056,128,1152,144C1248,160,1344,160,1392,160L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
      {/* Decorative elements below wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden" style={{
      height: '80px'
    }}>
        <motion.div className="absolute bottom-0 left-0 right-0" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 1,
        delay: 0.5
      }}>
          {/* Animated truck silhouettes */}
          <motion.div className="absolute bottom-2 left-0" initial={{
          x: -100
        }} animate={{
          x: '100vw'
        }} transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear'
        }}>
            <TruckIcon size={16} className="text-[#FF3A3A]/20" />
          </motion.div>
          <motion.div className="absolute bottom-6 left-20" initial={{
          x: -50
        }} animate={{
          x: '100vw'
        }} transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          delay: 2
        }}>
            <TruckIcon size={12} className="text-[#FF3A3A]/15" />
          </motion.div>
          {/* Route lines */}
          <svg width="100%" height="80" className="absolute bottom-0">
            <motion.path d="M0,40 Q360,20 720,40 T1440,40" stroke="#FF3A3A" strokeWidth="0.5" strokeDasharray="5,5" strokeOpacity="0.2" fill="none" initial={{
            pathLength: 0,
            opacity: 0
          }} animate={{
            pathLength: 1,
            opacity: 1
          }} transition={{
            duration: 2
          }} />
            <motion.path d="M0,60 Q360,80 720,60 T1440,60" stroke="#FF3A3A" strokeWidth="0.5" strokeDasharray="5,5" strokeOpacity="0.15" fill="none" initial={{
            pathLength: 0,
            opacity: 0
          }} animate={{
            pathLength: 1,
            opacity: 1
          }} transition={{
            duration: 2,
            delay: 0.5
          }} />
          </svg>
          {/* City dots */}
          {[...Array(8)].map((_, i) => <motion.div key={i} className="absolute bottom-0 w-2 h-2 rounded-full bg-[#FF3A3A]/30" style={{
          left: `${10 + i * 12}%`,
          bottom: `${10 + i % 3 * 15}px`
        }} initial={{
          scale: 0
        }} animate={{
          scale: [0, 1.5, 1]
        }} transition={{
          duration: 0.8,
          delay: 0.1 * i,
          repeat: Infinity,
          repeatDelay: 5 + i
        }} />)}
        </motion.div>
      </div>
    </section>;
}