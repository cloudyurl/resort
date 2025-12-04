export interface Resort {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  priceRange: string;
  amenities: string[];
  bookingUrl: string;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'Twitter';
  username: string;
  url: string;
}

export const resorts: Resort[] = [
  {
    id: '1',
    name: 'Azure Paradise Maldives',
    location: 'Maldives',
    description: 'Experience the ultimate luxury in our overwater villas with direct access to the turquoise lagoon.',
    imageUrl: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1974&auto=format&fit=crop',
    priceRange: '$$$$',
    amenities: ['Private Pool', 'Spa', 'Fine Dining', 'Water Sports'],
    bookingUrl: '#',
  },
  {
    id: '2',
    name: 'Serengeti Safari Lodge',
    location: 'Tanzania',
    description: 'Witness the Great Migration from the comfort of your luxury tented suite in the heart of the Serengeti.',
    imageUrl: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=2070&auto=format&fit=crop',
    priceRange: '$$$$',
    amenities: ['Game Drives', 'Bush Dinners', 'Infinity Pool', 'Guided Walks'],
    bookingUrl: '#',
  },
  {
    id: '3',
    name: 'Alpine Zen Retreat',
    location: 'Swiss Alps',
    description: 'Find your inner peace amidst the snow-capped peaks. A sanctuary for wellness and relaxation.',
    imageUrl: 'https://images.unsplash.com/photo-1519659528534-7fd733a832a0?q=80&w=2026&auto=format&fit=crop',
    priceRange: '$$$',
    amenities: ['Thermal Spa', 'Ski-in/Ski-out', 'Yoga Studio', 'Organic Cuisine'],
    bookingUrl: '#',
  },
  {
    id: '4',
    name: 'Kyoto Imperial Gardens',
    location: 'Kyoto, Japan',
    description: 'Immerse yourself in traditional Japanese culture and hospitality in our historic ryokan.',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop',
    priceRange: '$$$',
    amenities: ['Onsen', 'Tea Ceremony', 'Kaiseki Dining', 'Zen Garden'],
    bookingUrl: '#',
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: 'Instagram',
    username: '@azureparadise',
    url: 'https://instagram.com',
  },
  {
    platform: 'Instagram',
    username: '@serengetilodge',
    url: 'https://instagram.com',
  },
  {
    platform: 'Instagram',
    username: '@alpinezen',
    url: 'https://instagram.com',
  },
];
