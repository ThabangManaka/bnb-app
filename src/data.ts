export type Listing = {
  id: string
  title: string
  location: string
  category: string
  price: number
  rating: number
  reviews: number
  guests: number
  bedrooms: number
  beds: number
  baths: number
  host: string
  hostAvatar: string
  description: string
  amenities: string[]
  images: string[]
}

export const categories = [
  'Amazing views',
  'Beachfront',
  'Cabins',
  'City',
  'Countryside',
  'Design',
  'Pools',
  'Tiny homes',
]

export const listings: Listing[] = [
  {
    id: 'camps-bay-villa',
    title: 'Oceanview villa with private pool',
    location: 'Camps Bay, Cape Town',
    category: 'Beachfront',
    price: 4200,
    rating: 4.97,
    reviews: 128,
    guests: 6,
    bedrooms: 3,
    beds: 4,
    baths: 3,
    host: 'Lerato',
    hostAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    description:
      'Wake up to Atlantic views in this light-filled Camps Bay villa. The pool deck looks out over the Twelve Apostles, and the beach is a five-minute walk.',
    amenities: ['Wifi', 'Pool', 'Kitchen', 'Parking', 'Ocean view', 'Workspace'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'joburg-loft',
    title: 'Design loft in Maboneng',
    location: 'Johannesburg, Gauteng',
    category: 'City',
    price: 980,
    rating: 4.86,
    reviews: 74,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    host: 'Thabo',
    hostAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    description:
      'A compact loft with gallery walls, a barista coffee setup, and easy access to restaurants and rooftop bars.',
    amenities: ['Wifi', 'Kitchen', 'Workspace', 'Self check-in'],
    images: [
      'https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'stellenbosch-cabin',
    title: 'Vineyard cabin among the oaks',
    location: 'Stellenbosch, Western Cape',
    category: 'Cabins',
    price: 1650,
    rating: 4.94,
    reviews: 91,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 1,
    host: 'Anika',
    hostAvatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    description:
      'A quiet cabin on a working wine farm. Walk to tasting rooms, then come back to a wood-fired pizza oven and a stargazing deck.',
    amenities: ['Wifi', 'Fireplace', 'Kitchen', 'Parking', 'Garden'],
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d0?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'durban-suite',
    title: 'Beachfront suite on the Golden Mile',
    location: 'Durban, KwaZulu-Natal',
    category: 'Amazing views',
    price: 1320,
    rating: 4.81,
    reviews: 56,
    guests: 3,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    host: 'Sipho',
    hostAvatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    description:
      'Floor-to-ceiling windows, a balcony over the promenade, and morning swims a few steps from the building.',
    amenities: ['Wifi', 'Air conditioning', 'Kitchen', 'Beach access', 'Elevator'],
    images: [
      'https://images.unsplash.com/photo-1499793983690-e8da18183a20?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'karoo-farm',
    title: 'Karoo farmhouse with a pool',
    location: 'Prince Albert, Western Cape',
    category: 'Countryside',
    price: 2100,
    rating: 4.99,
    reviews: 43,
    guests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 3,
    host: 'Elmarie',
    hostAvatar: 'https://randomuser.me/api/portraits/women/12.jpg',
    description:
      'A restored farmhouse for slow weekends: hammocks, a long table under the trees, and huge Karoo skies.',
    amenities: ['Pool', 'Kitchen', 'Parking', 'Pets allowed', 'Firepit'],
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1505691938895-1758d7fcb75f?auto=format&fit=crop&w=1400&q=80',
    ],
  },
  {
    id: 'tiny-forest',
    title: 'Tiny home in a milkwood forest',
    location: 'Knysna, Garden Route',
    category: 'Tiny homes',
    price: 890,
    rating: 4.92,
    reviews: 112,
    guests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    host: 'Maya',
    hostAvatar: 'https://randomuser.me/api/portraits/women/21.jpg',
    description:
      'A 28-square-metre cabin with a loft bed, rain shower, and a deck that sits in the trees.',
    amenities: ['Wifi', 'Kitchenette', 'Heating', 'Nature views'],
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80',
    ],
  },
]
