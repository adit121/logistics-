import React, { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { MapPinIcon } from 'lucide-react';
// Branch locations
const branches = [{
  name: 'Mumbai',
  position: {
    lat: 19.076,
    lng: 72.8777
  },
  type: 'Headquarters',
  address: 'Andheri East, Mumbai 400069'
}, {
  name: 'Delhi',
  position: {
    lat: 28.7041,
    lng: 77.1025
  },
  type: 'Regional Office',
  address: 'Karol Bagh, New Delhi 110005'
}, {
  name: 'Bangalore',
  position: {
    lat: 12.9716,
    lng: 77.5946
  },
  type: 'Regional Office',
  address: 'Whitefield, Bangalore 560066'
}, {
  name: 'Chennai',
  position: {
    lat: 13.0827,
    lng: 80.2707
  },
  type: 'Regional Office',
  address: 'Anna Nagar, Chennai 600040'
}, {
  name: 'Kolkata',
  position: {
    lat: 22.5726,
    lng: 88.3639
  },
  type: 'Regional Office',
  address: 'Salt Lake City, Kolkata 700106'
}, {
  name: 'Hyderabad',
  position: {
    lat: 17.385,
    lng: 78.4867
  },
  type: 'Branch Office',
  address: 'Hitech City, Hyderabad 500081'
}, {
  name: 'Ahmedabad',
  position: {
    lat: 23.0225,
    lng: 72.5714
  },
  type: 'Branch Office',
  address: 'Navrangpura, Ahmedabad 380009'
}, {
  name: 'Pune',
  position: {
    lat: 18.5204,
    lng: 73.8567
  },
  type: 'Branch Office',
  address: 'Hinjewadi, Pune 411057'
}];
// Map container styles
const containerStyle = {
  width: '100%',
  height: '500px',
  borderRadius: '8px'
};
// Map center (center of India)
const center = {
  lat: 20.5937,
  lng: 78.9629
};
// Map options
const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [{
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{
      color: '#e9e9e9'
    }, {
      lightness: 17
    }]
  }, {
    featureType: 'landscape',
    elementType: 'geometry',
    stylers: [{
      color: '#f5f5f5'
    }, {
      lightness: 20
    }]
  }, {
    featureType: 'road.highway',
    elementType: 'geometry.fill',
    stylers: [{
      color: '#ffffff'
    }, {
      lightness: 17
    }]
  }, {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{
      color: '#ffffff'
    }, {
      lightness: 29
    }, {
      weight: 0.2
    }]
  }, {
    featureType: 'road.arterial',
    elementType: 'geometry',
    stylers: [{
      color: '#ffffff'
    }, {
      lightness: 18
    }]
  }, {
    featureType: 'road.local',
    elementType: 'geometry',
    stylers: [{
      color: '#ffffff'
    }, {
      lightness: 16
    }]
  }, {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{
      color: '#f5f5f5'
    }, {
      lightness: 21
    }]
  }, {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [{
      color: '#FF3A3A'
    }, {
      lightness: 80
    }, {
      weight: 1.2
    }]
  }]
};
export function IndiaMap() {
  const [selectedBranch, setSelectedBranch] = useState<any>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  // Load the Google Maps API
  const {
    isLoaded
  } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: '' // In a real application, you would add your API key here
  });
  // Store map instance when loaded
  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);
  // Clear map instance when unmounted
  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);
  return <section id="network" className="py-24 bg-gradient-to-b from-white to-[#FFF5F5] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3174&q=80')] bg-cover bg-center opacity-5"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-white via-[#FFF5F5] to-white opacity-90"></div>
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#FF3A3A]/5 filter blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 rounded-full bg-[#FF3A3A]/10 filter blur-xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Our Network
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
            Pan-India Presence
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
            With strategically located branches across India, we ensure seamless
            logistics coverage nationwide.
          </motion.p>
        </div>

        <motion.div className="relative bg-white/80 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden border border-[#FF3A3A]/20" initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.7
      }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FFF5F5]/80 to-white/90 z-0"></div>
          {/* Map background pattern */}
          <div className="absolute inset-0 opacity-5 z-0">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FF3A3A" strokeWidth="0.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          <div className="relative z-10 p-4 md:p-8">
            <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-inner">
              {isLoaded ? <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={5} onLoad={onLoad} onUnmount={onUnmount} options={mapOptions}>
                  {branches.map((branch, index) => <Marker key={index} position={branch.position} icon={{
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: branch.type === 'Headquarters' ? '#0F172A' : '#FF3A3A',
                fillOpacity: 1,
                strokeWeight: 2,
                strokeColor: '#FFFFFF',
                scale: 8
              }} onClick={() => setSelectedBranch(branch)} animation={google.maps.Animation.DROP} />)}
                  {selectedBranch && <InfoWindow position={selectedBranch.position} onCloseClick={() => setSelectedBranch(null)}>
                      <div className="p-2 max-w-[200px]">
                        <h4 className="font-semibold text-[#0F172A]">
                          {selectedBranch.name}
                        </h4>
                        <p className="text-sm text-[#FF3A3A] mb-1">
                          {selectedBranch.type}
                        </p>
                        <p className="text-xs text-gray-600">
                          {selectedBranch.address}
                        </p>
                      </div>
                    </InfoWindow>}
                </GoogleMap> : <div className="w-full h-full flex items-center justify-center bg-[#f0f8ff]">
                  <div className="animate-pulse text-[#00CFFF]">
                    Loading map...
                  </div>
                </div>}
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4 md:p-8 pt-0">
            {branches.map((branch, index) => <motion.div key={index} className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm p-3 border border-[#FF3A3A]/10 hover:border-[#FF3A3A]/30 transition-all" whileHover={{
            y: -5,
            boxShadow: '0 10px 25px -5px rgba(255, 58, 58, 0.1)'
          }} onClick={() => {
            setSelectedBranch(branch);
            if (map) {
              map.panTo(branch.position);
              map.setZoom(8);
            }
          }} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.3,
            delay: index * 0.05
          }}>
                <div className="flex items-center">
                  <div className="mr-3">
                    <div className={`w-8 h-8 rounded-full ${branch.type === 'Headquarters' ? 'bg-[#0F172A]' : 'bg-[#FF3A3A]'} flex items-center justify-center`}>
                      <MapPinIcon size={16} className="text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#0F172A]">
                      {branch.name}
                    </h4>
                    <p className="text-xs text-gray-500">{branch.type}</p>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </motion.div>
      </div>
    </section>;
}