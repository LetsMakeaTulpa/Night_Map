import { motion } from 'framer-motion';
import { City } from '../data/cities';
import { MapPin } from 'lucide-react';

interface CityListProps {
  cities: City[];
  selectedCity: City | null;
  onCitySelect: (city: City) => void;
}

const categoryColors: Record<string, string> = {
  megacity: 'text-amber-400',
  capital: 'text-blue-400',
  cultural: 'text-purple-400',
  tech: 'text-green-400',
};

const categoryDots: Record<string, string> = {
  megacity: 'bg-amber-400',
  capital: 'bg-blue-400',
  cultural: 'bg-purple-400',
  tech: 'bg-green-400',
};

export default function CityList({ cities, selectedCity, onCitySelect }: CityListProps) {
  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="absolute left-4 top-4 bottom-16 w-56 hidden lg:flex flex-col bg-black/50 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden z-20"
    >
      {/* Header */}
      <div className="p-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5 text-blue-400" />
          <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">Cities</h3>
          <span className="ml-auto text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-full">
            {cities.length}
          </span>
        </div>
      </div>

      {/* City list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {cities.map((city, index) => (
          <motion.button
            key={city.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.03 }}
            onClick={() => onCitySelect(city)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 group ${
              selectedCity?.id === city.id
                ? 'bg-blue-500/15 border border-blue-400/30'
                : 'hover:bg-white/5 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${categoryDots[city.category]}`} />
              <span className={`text-xs font-medium ${
                selectedCity?.id === city.id ? 'text-white' : 'text-gray-300 group-hover:text-white'
              } transition-colors`}>
                {city.name}
              </span>
              <span className="ml-auto text-[10px] text-gray-600">
                {city.country}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Legend */}
      <div className="p-3 border-t border-white/10 space-y-1.5">
        <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Legend</p>
        {Object.entries(categoryDots).map(([key, color]) => (
          <div key={key} className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${color}`} />
            <span className="text-[10px] text-gray-400 capitalize">{key}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
