export interface City {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  population: string;
  timezone: string;
  description: string;
  category: 'megacity' | 'capital' | 'cultural' | 'tech';
}

export const cities: City[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lng: 139.6503,
    population: '37.4M',
    timezone: 'UTC+9',
    description: 'The world\'s most populous metropolitan area, a dazzling blend of ultramodern and traditional.',
    category: 'megacity'
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'United States',
    lat: 40.7128,
    lng: -74.006,
    population: '18.8M',
    timezone: 'UTC-5',
    description: 'The city that never sleeps, a global hub of finance, culture, and innovation.',
    category: 'megacity'
  },
  {
    id: 'london',
    name: 'London',
    country: 'United Kingdom',
    lat: 51.5074,
    lng: -0.1278,
    population: '9.0M',
    timezone: 'UTC+0',
    description: 'A historic capital where centuries of heritage meet cutting-edge modernity.',
    category: 'capital'
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    lat: 48.8566,
    lng: 2.3522,
    population: '11.0M',
    timezone: 'UTC+1',
    description: 'The City of Light, renowned for its art, fashion, gastronomy, and culture.',
    category: 'cultural'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
    population: '3.4M',
    timezone: 'UTC+4',
    description: 'A futuristic oasis in the desert, known for luxury and architectural marvels.',
    category: 'tech'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    population: '5.7M',
    timezone: 'UTC+8',
    description: 'A global commerce hub where lush gardens meet gleaming skyscrapers.',
    category: 'tech'
  },
  {
    id: 'sydney',
    name: 'Sydney',
    country: 'Australia',
    lat: -33.8688,
    lng: 151.2093,
    population: '5.3M',
    timezone: 'UTC+11',
    description: 'A harbor city famous for its opera house and stunning coastal beauty.',
    category: 'cultural'
  },
  {
    id: 'shanghai',
    name: 'Shanghai',
    country: 'China',
    lat: 31.2304,
    lng: 121.4737,
    population: '27.0M',
    timezone: 'UTC+8',
    description: 'China\'s largest city, a global financial hub with a stunning skyline.',
    category: 'megacity'
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    country: 'India',
    lat: 19.076,
    lng: 72.8777,
    population: '20.4M',
    timezone: 'UTC+5:30',
    description: 'India\'s city of dreams, the financial and entertainment capital.',
    category: 'megacity'
  },
  {
    id: 'sao-paulo',
    name: 'São Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lng: -46.6333,
    population: '22.0M',
    timezone: 'UTC-3',
    description: 'South America\'s largest city, a vibrant cultural and economic powerhouse.',
    category: 'megacity'
  },
  {
    id: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    lat: 30.0444,
    lng: 31.2357,
    population: '20.9M',
    timezone: 'UTC+2',
    description: 'The gateway to ancient wonders, where the Nile meets millennia of history.',
    category: 'cultural'
  },
  {
    id: 'moscow',
    name: 'Moscow',
    country: 'Russia',
    lat: 55.7558,
    lng: 37.6173,
    population: '12.5M',
    timezone: 'UTC+3',
    description: 'A grand capital with iconic architecture and rich cultural heritage.',
    category: 'capital'
  },
  {
    id: 'berlin',
    name: 'Berlin',
    country: 'Germany',
    lat: 52.52,
    lng: 13.405,
    population: '3.6M',
    timezone: 'UTC+1',
    description: 'A creative capital known for its art scene, nightlife, and modern history.',
    category: 'cultural'
  },
  {
    id: 'seoul',
    name: 'Seoul',
    country: 'South Korea',
    lat: 37.5665,
    lng: 126.978,
    population: '9.7M',
    timezone: 'UTC+9',
    description: 'A hyper-connected metropolis blending ancient palaces with K-culture.',
    category: 'tech'
  },
  {
    id: 'los-angeles',
    name: 'Los Angeles',
    country: 'United States',
    lat: 34.0522,
    lng: -118.2437,
    population: '13.2M',
    timezone: 'UTC-8',
    description: 'The entertainment capital of the world, sprawled under perpetual sunshine.',
    category: 'cultural'
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Turkey',
    lat: 41.0082,
    lng: 28.9784,
    population: '15.5M',
    timezone: 'UTC+3',
    description: 'Where East meets West, a transcontinental city of breathtaking history.',
    category: 'cultural'
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    lat: 13.7563,
    lng: 100.5018,
    population: '10.5M',
    timezone: 'UTC+7',
    description: 'A vibrant capital known for ornate temples and electrifying street life.',
    category: 'cultural'
  },
  {
    id: 'lagos',
    name: 'Lagos',
    country: 'Nigeria',
    lat: 6.5244,
    lng: 3.3792,
    population: '15.4M',
    timezone: 'UTC+1',
    description: 'Africa\'s largest city, a dynamic hub of commerce and creativity.',
    category: 'megacity'
  },
  {
    id: 'mexico-city',
    name: 'Mexico City',
    country: 'Mexico',
    lat: 19.4326,
    lng: -99.1332,
    population: '21.8M',
    timezone: 'UTC-6',
    description: 'A high-altitude metropolis rich in history, art, and culinary tradition.',
    category: 'cultural'
  },
  {
    id: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    lat: -1.2921,
    lng: 36.8219,
    population: '4.7M',
    timezone: 'UTC+3',
    description: 'East Africa\'s dynamic capital, a gateway to safari and tech innovation.',
    category: 'tech'
  }
];

// Convert lat/lng to x/y positions on a map projection (simple equirectangular)
export function latLngToXY(lat: number, lng: number, width: number, height: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}
