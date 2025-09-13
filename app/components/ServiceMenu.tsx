
'use client';

interface Service {
  id: string;
  name: string;
  planet: string;
  description: string;
  url: string;
  image: string;
}

interface ServiceMenuProps {
  services: Service[];
  selectedService: Service;
  onServiceHover: (service: Service) => void;
}

export default function ServiceMenu({ services, selectedService, onServiceHover }: ServiceMenuProps) {
  return (
    <div className="h-full flex items-center justify-center relative z-10 py-8">
      <div className="w-full max-w-sm h-full overflow-hidden">
        <div className="space-y-1 px-4">
          {services.map((service) => (
            <div
              key={service.id}
              onMouseEnter={() => onServiceHover(service)}
              className={`
                group cursor-pointer transition-all duration-300 ease-out
                px-4 py-3 rounded-lg relative overflow-hidden
                ${selectedService.id === service.id 
                  ? 'bg-orange-500/20 border-l-4 border-orange-400' 
                  : 'hover:bg-white/5 hover:border-l-4 hover:border-orange-300/50'
                }
              `}
            >
              <div className="flex items-center space-x-4">
                <div className={`
                  w-3 h-3 rounded-full transition-all duration-300
                  ${selectedService.id === service.id 
                    ? 'bg-orange-400 shadow-lg shadow-orange-400/50' 
                    : 'bg-gray-600 group-hover:bg-orange-300'
                  }
                `} />
                
                <div className="flex-1">
                  <div className={`
                    text-sm font-bold tracking-wider transition-colors duration-300
                    ${selectedService.id === service.id 
                      ? 'text-orange-400' 
                      : 'text-gray-300 group-hover:text-white'
                    }
                  `}>
                    {service.name}
                  </div>
                  <div className="text-xs text-gray-500 tracking-wide mt-1">
                    {service.planet}
                  </div>
                </div>
              </div>

              <div className={`
                absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent 
                transition-opacity duration-300
                ${selectedService.id === service.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}
              `} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}