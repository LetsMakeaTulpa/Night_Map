import { motion } from 'framer-motion';
import { City, latLngToXY } from '../data/cities';
import { detailedContinents } from '../data/worldMap';
import CityMarker from './CityMarker';

interface WorldMapProps {
  cities: City[];
  selectedCity: City | null;
  onCitySelect: (city: City) => void;
}

const MAP_WIDTH = 420;
const MAP_HEIGHT = 280;

export default function WorldMap({ cities, selectedCity, onCitySelect }: WorldMapProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background stars */}
      <div className="absolute inset-0">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* SVG Map */}
      <motion.svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="w-full h-full max-w-5xl"
        style={{ filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.1))' }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <defs>
          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Continent gradient */}
          <linearGradient id="continentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0f1b2d" stopOpacity="0.8" />
          </linearGradient>

          {/* Grid pattern */}
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(59,130,246,0.05)" strokeWidth="0.5" />
          </pattern>

          {/* Radial glow for atmosphere */}
          <radialGradient id="atmosphere" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e40af" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background grid */}
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="url(#grid)" />

        {/* Atmosphere glow */}
        <ellipse cx={MAP_WIDTH / 2} cy={MAP_HEIGHT / 2} rx={MAP_WIDTH / 2} ry={MAP_HEIGHT / 2} fill="url(#atmosphere)" />

        {/* Latitude/Longitude lines */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line
            key={`lat-${i}`}
            x1={0}
            y1={(MAP_HEIGHT / 6) * i}
            x2={MAP_WIDTH}
            y2={(MAP_HEIGHT / 6) * i}
            stroke="rgba(59,130,246,0.08)"
            strokeWidth={0.5}
            strokeDasharray="4,4"
          />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <line
            key={`lng-${i}`}
            x1={(MAP_WIDTH / 8) * i}
            y1={0}
            x2={(MAP_WIDTH / 8) * i}
            y2={MAP_HEIGHT}
            stroke="rgba(59,130,246,0.08)"
            strokeWidth={0.5}
            strokeDasharray="4,4"
          />
        ))}

        {/* Equator */}
        <line
          x1={0}
          y1={MAP_HEIGHT / 2}
          x2={MAP_WIDTH}
          y2={MAP_HEIGHT / 2}
          stroke="rgba(59,130,246,0.15)"
          strokeWidth={0.5}
          strokeDasharray="6,3"
        />

        {/* Continents */}
        {Object.entries(detailedContinents).map(([name, paths]) => (
          <g key={name}>
            {paths.map((path, i) => (
              <motion.path
                key={`${name}-${i}`}
                d={path}
                fill="url(#continentGrad)"
                stroke="rgba(59,130,246,0.3)"
                strokeWidth={0.5}
                initial={{ opacity: 0, pathLength: 0 }}
                animate={{ opacity: 1, pathLength: 1 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 1 }}
              />
            ))}
          </g>
        ))}

        {/* Connection lines between cities */}
        {cities.slice(0, 8).map((city, i) => {
          const nextCity = cities[(i + 3) % cities.length];
          const from = latLngToXY(city.lat, city.lng, MAP_WIDTH, MAP_HEIGHT);
          const to = latLngToXY(nextCity.lat, nextCity.lng, MAP_WIDTH, MAP_HEIGHT);
          const midX = (from.x + to.x) / 2;
          const midY = Math.min(from.y, to.y) - 20;

          return (
            <motion.path
              key={`connection-${i}`}
              d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
              fill="none"
              stroke="rgba(59,130,246,0.1)"
              strokeWidth={0.5}
              strokeDasharray="3,3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 1 + i * 0.1, duration: 1.5 }}
            />
          );
        })}

        {/* City markers */}
        {cities.map((city, index) => {
          const { x, y } = latLngToXY(city.lat, city.lng, MAP_WIDTH, MAP_HEIGHT);
          return (
            <CityMarker
              key={city.id}
              city={city}
              x={x}
              y={y}
              isSelected={selectedCity?.id === city.id}
              onClick={() => onCitySelect(city)}
              index={index}
            />
          );
        })}
      </motion.svg>

      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-blue-500/30" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r border-t border-blue-500/30" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l border-b border-blue-500/30" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-blue-500/30" />
    </div>
  );
}
