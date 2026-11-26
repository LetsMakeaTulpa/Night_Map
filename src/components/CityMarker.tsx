import { motion } from 'framer-motion';
import { City } from '../data/cities';

interface CityMarkerProps {
  city: City;
  x: number;
  y: number;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

const categoryColors: Record<string, { glow: string; dot: string; ring: string }> = {
  megacity: { glow: '#f59e0b', dot: '#fbbf24', ring: '#f59e0b' },
  capital: { glow: '#3b82f6', dot: '#60a5fa', ring: '#3b82f6' },
  cultural: { glow: '#a855f7', dot: '#c084fc', ring: '#a855f7' },
  tech: { glow: '#10b981', dot: '#34d399', ring: '#10b981' },
};

export default function CityMarker({ city, x, y, isSelected, onClick, index }: CityMarkerProps) {
  const colors = categoryColors[city.category];

  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.05, duration: 0.4, ease: 'easeOut' }}
      onClick={onClick}
      className="cursor-pointer"
    >
      {/* Outer glow pulse */}
      <motion.circle
        cx={x}
        cy={y}
        r={isSelected ? 18 : 12}
        fill="none"
        stroke={colors.glow}
        strokeWidth={0.5}
        opacity={0.3}
        animate={{
          r: [isSelected ? 18 : 12, isSelected ? 24 : 16, isSelected ? 18 : 12],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Middle glow */}
      <circle
        cx={x}
        cy={y}
        r={isSelected ? 10 : 7}
        fill={colors.glow}
        opacity={0.15}
        filter="url(#glow)"
      />

      {/* Inner dot */}
      <motion.circle
        cx={x}
        cy={y}
        r={isSelected ? 5 : 3}
        fill={colors.dot}
        animate={{
          r: isSelected ? [5, 6, 5] : [3, 3.5, 3],
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        filter="url(#glow)"
      />

      {/* Center bright point */}
      <circle
        cx={x}
        cy={y}
        r={1.5}
        fill="white"
        opacity={0.9}
      />

      {/* City name label */}
      {(isSelected) && (
        <motion.g
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <rect
            x={x - 35}
            y={y - 28}
            width={70}
            height={16}
            rx={4}
            fill="rgba(0,0,0,0.8)"
            stroke={colors.ring}
            strokeWidth={0.5}
          />
          <text
            x={x}
            y={y - 17}
            textAnchor="middle"
            fill="white"
            fontSize="8"
            fontFamily="system-ui"
            fontWeight="500"
          >
            {city.name}
          </text>
        </motion.g>
      )}
    </motion.g>
  );
}
