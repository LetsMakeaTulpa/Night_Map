import { motion } from 'framer-motion';
import { City } from '../data/cities';

interface StatsBarProps {
  cities: City[];
}

export default function StatsBar({ cities }: StatsBarProps) {
  const megacities = cities.filter(c => c.category === 'megacity').length;
  const capitals = cities.filter(c => c.category === 'capital').length;
  const cultural = cities.filter(c => c.category === 'cultural').length;
  const tech = cities.filter(c => c.category === 'tech').length;

  const stats = [
    { label: 'Megacities', value: megacities, color: 'from-amber-500 to-orange-500', icon: '🏙️' },
    { label: 'Capitals', value: capitals, color: 'from-blue-500 to-cyan-500', icon: '🏛️' },
    { label: 'Cultural', value: cultural, color: 'from-purple-500 to-pink-500', icon: '🎭' },
    { label: 'Tech Hubs', value: tech, color: 'from-green-500 to-emerald-500', icon: '💡' },
  ];

  return (
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="flex items-center gap-3 px-6 py-3 border-t border-white/10 backdrop-blur-md bg-black/40"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6 + i * 0.1 }}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5"
        >
          <span className="text-sm">{stat.icon}</span>
          <div>
            <p className="text-xs font-bold text-white">{stat.value}</p>
            <p className="text-[10px] text-gray-500">{stat.label}</p>
          </div>
        </motion.div>
      ))}

      <div className="ml-auto flex items-center gap-2">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-green-400"
        />
        <span className="text-xs text-gray-400">Live</span>
      </div>
    </motion.div>
  );
}
