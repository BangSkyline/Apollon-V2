'use client';

import { useEffect, useState } from 'react';

interface Service {
  id: string;
  name: string;
  planet: string;
  description: string;
  url: string;
  image: string;
}

interface PlanetDisplayProps {
  service: Service;
}

export default function PlanetDisplay({ service }: PlanetDisplayProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 150);
    return () => clearTimeout(timer);
  }, [service.id]);

  const handleAccessService = () => {
    window.open(service.url, '_blank');
  };

  return (
    <div className={`
      transition-all duration-500 ease-out transform
      ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
    `}>
      <div className="flex flex-col items-center space-y-8">
        <div 
          className="relative cursor-pointer group"
          onClick={handleAccessService}
        >
          <div className="w-96 h-96 relative">
            <div className={`
              w-full h-full rounded-full overflow-hidden
              shadow-2xl shadow-orange-500/30
              transition-all duration-700 ease-out
              group-hover:shadow-orange-400/50 group-hover:scale-105
              animate-pulse
            `}>
              <img 
                src={service.image}
                alt={service.planet}
                className="w-full h-full object-cover object-center"
              />
            </div>
            
            <div className={`
              absolute inset-0 rounded-full
              bg-gradient-to-br from-orange-400/20 via-transparent to-black/40
              transition-opacity duration-500
              group-hover:opacity-80
            `} />
            
            <div className={`
              absolute inset-0 rounded-full border-2 border-orange-400/30
              transition-all duration-500
              group-hover:border-orange-400/60 group-hover:shadow-lg group-hover:shadow-orange-400/30
            `} />
          </div>
        </div>

        <div className="text-center max-w-2xl px-8">
          <h2 className="text-5xl font-bold text-orange-400 mb-2 tracking-wider">
            {service.name}
          </h2>
          <h3 className="text-2xl text-gray-300 mb-6 tracking-wide">
            {service.planet}
          </h3>
          <p className="text-gray-400 text-xl leading-relaxed mb-8">
            {service.description}
          </p>
          
          <button
            onClick={handleAccessService}
            className={`
              px-10 py-5 bg-gradient-to-r from-orange-500 to-orange-600
              text-white font-bold text-xl tracking-wider rounded-lg
              transition-all duration-300 ease-out
              hover:from-orange-400 hover:to-orange-500 hover:shadow-lg hover:shadow-orange-500/50
              hover:scale-105 active:scale-95
              border border-orange-400/50 hover:border-orange-300
              whitespace-nowrap cursor-pointer
            `}
          >
            <i className="ri-rocket-2-line mr-3"></i>
            ACCÉDER AU SERVICE
          </button>
        </div>
      </div>
    </div>
  );
}