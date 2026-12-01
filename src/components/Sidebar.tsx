import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Users, Clock, Globe } from 'lucide-react';
import { City } from '../data/cities';

interface SidebarProps {
  city: City | null;
  onClose: () => void;
}

const categoryIcons: Record<string, string> = {
  megacity: '🏙️',
  capital: '🏛️',
  cultural: '🎭',
  tech: '💡',
};

const categoryLabels: Record<string, string> = {
  megacity: 'Megacity',
  capital: 'Capital',
  cultural: 'Cultural Hub',
  tech: 'Tech Center',
};

export default function Sidebar({ city, onClose }: SidebarProps) {
  return (
    <AnimatePresence>
      {city && (
        <motion.div
          initial={{ x: 350, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 350, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="absolute right-0 top-0 bottom-0 w-80 bg-black/70 backdrop-blur-xl border-l border-white/10 z-30 overflow-y-auto"
        >
          {/* Header */}
          <div className="relative p-6 border-b border-white/10">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </motion.button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-4xl mb-3"
            >
              {categoryIcons[city.category]}
            </motion.div>

            <motion.h2
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-2xl font-bold text-white"
            >
              {city.name}
            </motion.h2>

            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm text-blue-300/80 mt-1"
            >
              {city.country}
            </motion.p>

            <motion.span
              initial={{ width: 0 }}
              animate={{ width: 'auto' }}
              transition={{ delay: 0.3 }}
              className="inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30"
            >
              {categoryLabels[city.category]}
            </motion.span>
          </div>

          {/* Details */}
          <div className="p-6 space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm text-gray-300 leading-relaxed"
            >
              {city.description}
            </motion.p>

            <div className="space-y-3 mt-6">
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
              >
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Users className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Population</p>
                  <p className="text-sm font-medium text-white">{city.population}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
              >
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Clock className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Timezone</p>
                  <p className="text-sm font-medium text-white">{city.timezone}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
              >
                <div className="p-2 rounded-lg bg-green-500/10">
                  <MapPin className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Coordinates</p>
                  <p className="text-sm font-medium text-white">
                    {city.lat.toFixed(2)}°, {city.lng.toFixed(2)}°
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
              >
                <div className="p-2 rounded-lg bg-purple-500/10">
                  <Globe className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Region</p>
                  <p className="text-sm font-medium text-white">
                    {city.lat > 0 ? 'Northern' : 'Southern'} Hemisphere
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Night activity indicator */}
          <div className="p-6 border-t border-white/10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
            >
              <p className="text-xs text-gray-500 mb-2">Night Activity Level</p>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${60 + Math.random() * 35}%` }}
                  transition={{ delay: 0.7, duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {city.category === 'megacity' ? 'Very High' : 
                 city.category === 'cultural' ? 'High' : 
                 city.category === 'tech' ? 'Moderate-High' : 'Moderate'}
                {' '}— nightlife & evening activity
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
