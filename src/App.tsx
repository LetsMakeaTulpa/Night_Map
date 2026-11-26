import { useState, useMemo } from 'react';
import Header from './components/Header';
import WorldMap from './components/WorldMap';
import Sidebar from './components/Sidebar';
import StatsBar from './components/StatsBar';
import CityList from './components/CityList';
import { cities, City } from './data/cities';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredCities = useMemo(() => {
    if (activeFilter === 'all') return cities;
    return cities.filter(c => c.category === activeFilter);
  }, [activeFilter]);

  const handleCitySelect = (city: City) => {
    setSelectedCity(selectedCity?.id === city.id ? null : city);
  };

  const handleClose = () => {
    setSelectedCity(null);
  };

  return (
    <div className="relative w-full h-screen bg-[#0a0e1a] text-white overflow-hidden flex flex-col">
      {/* Ambient background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/3 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <Header
        cityCount={filteredCities.length}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />

      {/* Main map area */}
      <div className="relative flex-1 flex items-center justify-center">
        <WorldMap
          cities={filteredCities}
          selectedCity={selectedCity}
          onCitySelect={handleCitySelect}
        />

        {/* City List Panel */}
        <CityList
          cities={filteredCities}
          selectedCity={selectedCity}
          onCitySelect={handleCitySelect}
        />

        {/* Sidebar */}
        <Sidebar city={selectedCity} onClose={handleClose} />

        {/* Mobile filter pills */}
        <div className="md:hidden absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4">
          {['all', 'megacity', 'capital', 'cultural', 'tech'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-blue-500/30 text-blue-300 border border-blue-400/50'
                  : 'text-gray-400 bg-black/50 border border-white/10'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <StatsBar cities={filteredCities} />
    </div>
  );
}
