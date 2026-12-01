import { motion } from 'framer-motion';
import { Globe, Moon, Star } from 'lucide-react';

interface HeaderProps {
  cityCount: number;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = ['all', 'megacity', 'capital', 'cultural', 'tech'];

export default function Header({ cityCount, activeFilter, onFilterChange }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 backdrop-blur-md bg-black/40"
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <Globe className="w-8 h-8 text-blue-400" />
        </motion.div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-wide">
            Night Map
          </h1>
          <p className="text-xs text-blue-300/70">
            Exploring the world after dark
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => onFilterChange(filter)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-blue-500/30 text-blue-300 border border-blue-400/50'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
          <Moon className="w-3.5 h-3.5 text-yellow-300" />
          <span className="text-xs text-gray-300">{cityCount} cities</span>
        </div>
      </div>
    </motion.header>
  );
}
