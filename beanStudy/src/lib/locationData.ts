export interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  address: string;
  hours: string;
}

export const defaultLocations: Location[] = [
  {
    id: '1',
    name: 'Jittery Joe\'s',
    description: 'A cozy coffee shop perfect for studying with great WiFi and comfortable seating.',
    image: '/Jittery-Joes-logo-web.webp',
    address: '123 Baxter St, Athens, GA',
    hours: 'Mon-Fri: 7AM-9PM, Sat-Sun: 8AM-10PM'
  },
  {
    id: '2',
    name: 'Walker\'s Coffee & Pub',
    description: 'A popular study spot with excellent coffee and a quiet atmosphere during the day.',
    image: '/walkers.jpg',
    address: '128 College Ave, Athens, GA',
    hours: 'Mon-Sun: 8AM-12AM'
  },
  {
    id: '3',
    name: 'Two Story Coffee',
    description: 'Modern coffee shop with plenty of space for studying and group work sessions.',
    image: '/two-story.jpg',
    address: '460 E Broad St, Athens, GA',
    hours: 'Mon-Fri: 7AM-8PM, Sat-Sun: 8AM-8PM'
  }
];

export const STORAGE_KEY = 'beanStudyLocations';

export function getLocations(): Location[] {
  if (typeof window === 'undefined') {
    return defaultLocations;
  }
  
  const savedLocations = localStorage.getItem(STORAGE_KEY);
  if (savedLocations) {
    try {
      return JSON.parse(savedLocations);
    } catch (e) {
      console.error('Failed to load locations from localStorage');
      return defaultLocations;
    }
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultLocations));
  return defaultLocations;
}

export function saveLocations(locations: Location[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));
    window.dispatchEvent(new CustomEvent('locationsUpdated', { detail: locations }));
  }
}

