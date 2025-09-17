import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { StarIcon, ChevronRightIcon } from 'lucide-react';
// Using more reliable logo URLs and adding more logos
const clientLogos = [{
  name: 'Amazon',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png'
}, {
  name: 'Tata',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Tata_logo.svg/1280px-Tata_logo.svg.png'
}, {
  name: 'Reliance',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Reliance_Industries_Logo.svg/1200px-Reliance_Industries_Logo.svg.png'
}, {
  name: 'Mahindra',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Mahindra_Rise_Logo.png/1200px-Mahindra_Rise_Logo.png'
}, {
  name: 'Maruti Suzuki',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Maruti_Suzuki_Logo.svg/2560px-Maruti_Suzuki_Logo.svg.png'
}, {
  name: 'Flipkart',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Flipkart_logo.svg/2560px-Flipkart_logo.svg.png'
}, {
  name: 'Infosys',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Infosys_logo.svg/2560px-Infosys_logo.svg.png'
}, {
  name: 'Wipro',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Wipro_Primary_Logo_Color_RGB.svg/2560px-Wipro_Primary_Logo_Color_RGB.svg.png'
}, {
  name: 'Bajaj',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Bajaj_Auto_Logo.svg/1200px-Bajaj_Auto_Logo.svg.png'
}, {
  name: 'ITC',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/ITC_Limited_Logo.svg/2560px-ITC_Limited_Logo.svg.png'
}, {
  name: 'Hindustan Unilever',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Hindustan_Unilever_Logo.svg/2560px-Hindustan_Unilever_Logo.svg.png'
}, {
  name: 'Adani',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Adani_2012_logo.svg/1200px-Adani_2012_logo.svg.png'
},
// Adding more company logos
{
  name: 'Airtel',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Bharti_Airtel_Logo.svg/1024px-Bharti_Airtel_Logo.svg.png'
}, {
  name: 'HDFC Bank',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/HDFC_Bank_Logo.svg/2560px-HDFC_Bank_Logo.svg.png'
}, {
  name: 'Larsen & Toubro',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/L%26T_Logo.svg/2560px-L%26T_Logo.svg.png'
}, {
  name: 'Hero MotoCorp',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Hero_MotoCorp_Logo.svg/2560px-Hero_MotoCorp_Logo.svg.png'
}, {
  name: 'Nestle India',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Nestl%C3%A9.svg/2560px-Nestl%C3%A9.svg.png'
}, {
  name: 'Asian Paints',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Asian_Paints_Logo.svg/2560px-Asian_Paints_Logo.svg.png'
}, {
  name: 'JSW Group',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/JSW_Group_Logo.svg/2560px-JSW_Group_Logo.svg.png'
}, {
  name: 'Godrej',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Godrej_Logo.svg/2560px-Godrej_Logo.svg.png'
}, {
  name: 'Dabur',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Dabur_Logo.svg/2560px-Dabur_Logo.svg.png'
}, {
  name: 'Bharat Petroleum',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Bharat_Petroleum_Logo.svg/1280px-Bharat_Petroleum_Logo.svg.png'
}, {
  name: 'Aditya Birla Group',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Aditya_Birla_Group_Logo.svg/2560px-Aditya_Birla_Group_Logo.svg.png'
}, {
  name: 'Britannia',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Britannia_Industries_logo.svg/2560px-Britannia_Industries_logo.svg.png'
}];
const testimonials = [{
  name: 'Priya Sharma',
  position: 'Supply Chain Director, Tech Innovations Ltd',
  image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=988&q=80',
  testimonial: 'Jagdamba Logistics has transformed our supply chain with their reliable and innovative solutions. Their real-time tracking and exceptional customer service have significantly improved our operational efficiency.',
  rating: 5
}, {
  name: 'Rajiv Mehta',
  position: 'CEO, Global Exports Inc',
  image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80',
  testimonial: "We've been working with Jagdamba for over a decade, and their commitment to excellence has never wavered. Their pan-India network and international freight capabilities have been crucial for our business expansion.",
  rating: 5
}, {
  name: 'Ananya Patel',
  position: 'Logistics Manager, Retail Giants',
  image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=987&q=80',
  testimonial: 'The technology integration and custom logistics solutions provided by Jagdamba have streamlined our distribution network. Their team goes above and beyond to ensure timely deliveries even in challenging circumstances.',
  rating: 4
}];
export function ClientTrust() {
  const [loadedLogos, setLoadedLogos] = useState<{
    [key: string]: boolean;
  }>({});
  const handleImageLoad = (name: string) => {
    setLoadedLogos(prev => ({
      ...prev,
      [name]: true
    }));
  };
  const handleImageError = (name: string) => {
    setLoadedLogos(prev => ({
      ...prev,
      [name]: false
    }));
  };
  // Filter only logos that have successfully loaded
  const visibleLogos = clientLogos.filter(client => loadedLogos[client.name] !== false);
  return <section className="py-24 bg-white overflow-hidden">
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
            Our Clients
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
            Trusted by Industry Leaders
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
            We're proud to serve some of India's largest corporations and
            growing businesses with tailored logistics solutions.
          </motion.p>
        </div>
        {/* Client Logos - Two rows of marquee for fuller appearance */}
        <div className="mb-12">
          <Marquee gradient={false} speed={40} direction="left">
            <div className="flex items-center space-x-16 py-6">
              {clientLogos.slice(0, Math.ceil(clientLogos.length / 2)).map((client, index) => <div key={index} className="flex items-center justify-center h-16 mx-8">
                    <motion.img src={client.logo} alt={client.name} className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" whileHover={{
                scale: 1.1
              }} onLoad={() => handleImageLoad(client.name)} onError={() => handleImageError(client.name)} style={{
                display: loadedLogos[client.name] === false ? 'none' : 'block'
              }} />
                  </div>)}
            </div>
          </Marquee>
          <Marquee gradient={false} speed={30} direction="right" className="mt-8">
            <div className="flex items-center space-x-16 py-6">
              {clientLogos.slice(Math.ceil(clientLogos.length / 2)).map((client, index) => <div key={index} className="flex items-center justify-center h-16 mx-8">
                    <motion.img src={client.logo} alt={client.name} className="h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" whileHover={{
                scale: 1.1
              }} onLoad={() => handleImageLoad(client.name)} onError={() => handleImageError(client.name)} style={{
                display: loadedLogos[client.name] === false ? 'none' : 'block'
              }} />
                  </div>)}
            </div>
          </Marquee>
        </div>
        {/* Testimonials */}
        <div className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => <motion.div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow duration-300" initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }}>
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} size={16} className={i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'} fill={i < testimonial.rating ? 'currentColor' : 'none'} />)}
                  </div>
                  <p className="text-gray-600 mb-6">
                    "{testimonial.testimonial}"
                  </p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0F172A]">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.position}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-gray-100 p-4 bg-gray-50">
                  <motion.a href="#" className="flex items-center text-[#FF3A3A] font-medium text-sm" whileHover={{
                x: 5
              }}>
                    Read Full Story
                    <ChevronRightIcon size={16} className="ml-2" />
                  </motion.a>
                </div>
              </motion.div>)}
          </div>
        </div>
      </div>
    </section>;
}