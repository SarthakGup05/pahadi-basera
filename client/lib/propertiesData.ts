export interface PropertyService {
  id: string;
  serviceType: 'STAY' | 'KITCHEN' | 'COOK' | 'GUIDE' | 'LOCAL_CHEF' | 'FOREST_SAUNA' | 'NATIVE_GUIDE' | string;
  pricePerUnit: number;
  label?: string;
}

export interface PropertyImage {
  url: string;
  isFeatured?: boolean;
  displayOrder?: number;
}

export interface PropertyItem {
  id: string;
  title: string;
  description: string;
  location: string;
  pricePerNight: number;
  rating: string | number;
  reviewsCount: number;
  badge?: string | null;
  bgImage?: string;
  image?: string;
  images?: string[];
  about?: string;
  space?: string;
  maxGuests: number;
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
  securityDeposit?: number;
  checkInTime?: string;
  checkOutTime?: string;
  checkIn?: string;
  checkOut?: string;
  selfCheckIn?: string;
  petsAllowed?: boolean;
  smokingPolicy?: string;
  cancellationPolicy?: string;
  amenities: string[];
  altitude: number;
  type: string;
  services: PropertyService[];
  isActive?: boolean;
  isFeatured?: boolean;
  isPopular?: boolean;
  tag?: string;
  tagVariant?: string;
  shortDescription?: string;
  hostName?: string;
  hostBio?: string;
  hostPhone?: string;
  hostEmail?: string;
  hostAvatar?: string;
  hostResponseTime?: string;
}

export const defaultProperties: PropertyItem[] = [
  {
    id: 'deodar-whispers-manali',
    title: 'Deodar Whispers Heritage Wood Chalet',
    description: 'A handcrafted cedarwood sanctuary perched high above the Beas river in Old Manali, featuring stone fireplaces, traditional bukhari heating, and panoramic views of snow-draped Pir Panjal peaks.',
    about: 'Nestled amidst centuries-old deodar forests, Deodar Whispers offers an authentic Himalayan living experience. Savor quiet mornings with bird song, local apple orchard views, and evenings by the crackling cedar fire.',
    space: 'Two spacious wooden bedrooms with private balconies, an attic study with high-speed Starlink WiFi, and a cozy stone dining lounge.',
    location: 'Old Manali, Himachal Pradesh',
    pricePerNight: 4200,
    rating: '4.95',
    reviewsCount: 78,
    badge: 'Superhost',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop',
    bgImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1920&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop'
    ],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    securityDeposit: 2000,
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
    selfCheckIn: 'Keybox access at the chalet gate',
    petsAllowed: true,
    smokingPolicy: 'Balcony and outdoor lawn only',
    cancellationPolicy: 'Free cancellation up to 48 hours before check-in',
    amenities: ['Mountain View', 'Bukhari Heating', 'Starlink WiFi', 'Dedicated Parking', 'Organic Kitchen', 'Pet Friendly'],
    altitude: 2450,
    type: 'COTTAGE',
    isFeatured: true,
    isPopular: true,
    hostName: 'Thakur Mohan Singh',
    hostBio: 'Native Kullu resident and organic farmer sharing the tranquil magic of mountain life for over 8 years.',
    hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    hostResponseTime: 'Within 30 minutes',
    services: [
      { id: 'srv-1', serviceType: 'LOCAL_CHEF', label: 'Local Pahadi Chef & Organic Thali', pricePerUnit: 1200 },
      { id: 'srv-2', serviceType: 'FOREST_SAUNA', label: 'Evening Cedar Bonfire & Herbal Tea', pricePerUnit: 600 },
      { id: 'srv-3', serviceType: 'NATIVE_GUIDE', label: 'Jogini Falls Forest Trail Guide', pricePerUnit: 1500 }
    ]
  },
  {
    id: 'panchachuli-stone-lodge',
    title: 'Panchachuli Stargazer Stone Lodge',
    description: 'An architectural stone house overlooking the jagged Panchachuli peaks. Features floor-to-ceiling glass stargazing skylights, heated stone floors, and direct trailhead access.',
    about: 'Munsiyari’s finest secluded retreat. Built by local artisans using dry-stacked slate and pinewood, this lodge captures the golden sunrise directly onto the five snow spires.',
    space: 'Large master suite with celestial telescope, private stone patio, and fully equipped mountain kitchenette.',
    location: 'Munsiyari, Uttarakhand',
    pricePerNight: 5500,
    rating: '4.98',
    reviewsCount: 42,
    badge: 'Rare Find',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop',
    bgImage: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop'
    ],
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: 1,
    securityDeposit: 3000,
    checkInTime: '1:00 PM',
    checkOutTime: '10:30 AM',
    selfCheckIn: 'Host greets guests at the village entrance',
    petsAllowed: false,
    smokingPolicy: 'Strictly non-smoking indoors',
    cancellationPolicy: 'Flexible 72-hour cancellation policy',
    amenities: ['Stargazing Telescope', 'Heated Slate Floor', 'High-Speed WiFi', 'Fireplace', 'Pure Spring Water'],
    altitude: 2280,
    type: 'VILLAS',
    isFeatured: true,
    isPopular: true,
    hostName: 'Devika Rawat',
    hostBio: 'Naturalist and mountain photographer passionate about Himalayan biodiversity and dark-sky preservation.',
    hostAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
    hostResponseTime: 'Within 1 hour',
    services: [
      { id: 'srv-4', serviceType: 'GUIDE', label: 'Khalia Top 3,200m Summit Excursion', pricePerUnit: 2500 },
      { id: 'srv-5', serviceType: 'COOK', label: 'Traditional Kumaoni Madua & Gehat Dinner', pricePerUnit: 900 }
    ]
  },
  {
    id: 'tirthan-river-haven',
    title: 'Tirthan River Haven & Orchard Villa',
    description: 'Listen to the soothing rhythm of crystal-clear river waters right outside your window. Situated inside an active organic trout valley with apple orchards and pine woods.',
    about: 'Located at the gateway to the Great Himalayan National Park (UNESCO site), this riverfront villa combines modern comfort with pristine nature.',
    space: 'Three independent bedrooms with cedar balconies overlooking the river, stone fireplace living room, and riverside hammock garden.',
    location: 'Jibhi, Himachal Pradesh',
    pricePerNight: 3600,
    rating: '4.89',
    reviewsCount: 64,
    badge: 'Popular',
    image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1200&auto=format&fit=crop',
    bgImage: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1920&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1587061949409-02df41d5e562?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1200&auto=format&fit=crop'
    ],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    securityDeposit: 2500,
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
    selfCheckIn: 'Smart lock keypad',
    petsAllowed: true,
    smokingPolicy: 'Designated outdoor fire-pit zone',
    cancellationPolicy: 'Full refund up to 5 days prior to arrival',
    amenities: ['River Frontage', 'Angling Access', 'Bonfire Pit', 'Workation Ready', 'Full Kitchen', 'Pet Friendly'],
    altitude: 1600,
    type: 'RESORT',
    isFeatured: false,
    isPopular: true,
    hostName: 'Kunal Sharma',
    hostBio: 'Fly-fishing guide and slow-travel enthusiast welcoming travelers to the pristine Tirthan Valley.',
    hostAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    hostResponseTime: 'Within 15 minutes',
    services: [
      { id: 'srv-6', serviceType: 'GUIDE', label: 'Great Himalayan National Park Day Hike', pricePerUnit: 2000 },
      { id: 'srv-7', serviceType: 'FOREST_SAUNA', label: 'Riverbank Barbecue & Bonfire Night', pricePerUnit: 1100 }
    ]
  },
  {
    id: 'chopta-meadows-glamp',
    title: 'Chopta Alpine Sky Chalet',
    description: 'Breathtaking 360-degree snow panorama facing the Chaukhamba and Nanda Devi summits. Ideal basecamp for the Tungnath & Chandrashila summit trek.',
    about: 'Wake up above the cloud line in the mini-Switzerland of India. Heated eco-chalet equipped with warm down-quilts, hot showers, and warm spiced Himalayan tea.',
    space: 'Insulated geodesic chalet with king bed, viewing bay window, and private ensuite bathroom.',
    location: 'Chopta, Uttarakhand',
    pricePerNight: 4800,
    rating: '4.92',
    reviewsCount: 53,
    badge: 'High Altitude',
    image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop',
    bgImage: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1920&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop'
    ],
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    securityDeposit: 1500,
    checkInTime: '12:00 PM',
    checkOutTime: '10:00 AM',
    selfCheckIn: 'Staff on site 24/7',
    petsAllowed: false,
    smokingPolicy: 'Non-smoking chalet',
    cancellationPolicy: 'Moderate 48-hour cancellation policy',
    amenities: ['Chaukhamba View', 'Bukhari Wood Stove', 'Mountain Guides', 'Solar Hot Water', 'Trekking Gear'],
    altitude: 2700,
    type: 'COTTAGE',
    isFeatured: true,
    isPopular: false,
    hostName: 'Surendra Negi',
    hostBio: 'Certified mountaineer and native Garhwali guide with over 15 years leading Himalayan summit expeditions.',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    hostResponseTime: 'Within 2 hours',
    services: [
      { id: 'srv-8', serviceType: 'GUIDE', label: 'Chandrashila Sunrise Summit Trek Guide', pricePerUnit: 1800 },
      { id: 'srv-9', serviceType: 'STAY', label: 'Thermal Sleeping Bag & Crampon Rental', pricePerUnit: 500 }
    ]
  }
];

export const propertiesCatalog: Record<string, PropertyItem> = defaultProperties.reduce((acc, p) => {
  acc[p.id] = p;
  return acc;
}, {} as Record<string, PropertyItem>);

export const propertiesList: PropertyItem[] = defaultProperties;
