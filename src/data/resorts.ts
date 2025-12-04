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
    imageUrl: string; // Added for feed display
    postUrl: string; // Added for embed
}

export const resorts: Resort[] = [
    {
        id: '1',
        name: 'Acadian Homestay',
        location: 'Kotagiri, Nilgiris',
        description: 'A charming, intimate retreat nestled in the tea gardens of Kotagiri. Experience the misty mountains and colonial charm.',
        imageUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=2070&auto=format&fit=crop', // House in hills
        priceRange: '$$',
        amenities: ['Tea Garden Walks', 'Homemade Breakfast', 'Bonfire', 'Valley Views'],
        bookingUrl: '#',
    },
    {
        id: '2',
        name: 'Malai Osai',
        location: 'Ooty, Nilgiris',
        description: 'Your perfect escape to luxury, nature, and relaxation. Surrounded by lush tea estates and rolling hills of Ooty.',
        imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop', // Luxury resort view
        priceRange: '15000',
        amenities: ['Tea Estate Views', 'Premium Villas', 'Nature Walks', 'Rejuvenation'],
        bookingUrl: 'https://malaiosai.in/',
    },
];

export const socialLinks: SocialLink[] = [
    {
        platform: 'Instagram',
        username: '@theacadianresort',
        url: 'https://www.instagram.com/theacadianresort',
        imageUrl: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop', // Tea plucking
        postUrl: 'https://www.instagram.com/p/C8_z1y_y_y_/',
    },
    {
        platform: 'Instagram',
        username: '@malaiosai__',
        url: 'https://www.instagram.com/malaiosai__/',
        imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2070&auto=format&fit=crop', // Misty forest road
        postUrl: 'https://www.instagram.com/p/C8_z1y_y_y_/',
    },
    {
        platform: 'Instagram',
        username: '@nilgiricollection',
        url: 'https://instagram.com',
        imageUrl: 'https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?q=80&w=1974&auto=format&fit=crop', // Tea cup with view
        postUrl: 'https://www.instagram.com/p/C8_z1y_y_y_/',
    },
];
