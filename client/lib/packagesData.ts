export interface PackageItem {
  id: string;
  num: string;
  title: string;
  region: 'Uttarakhand' | 'Himachal' | 'Kashmir' | 'Sikkim';
  location: string;
  duration: string;
  durationDays: number;
  vibe: 'Adventure' | 'Wellness' | 'Celestial' | 'Heritage';
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  price: number;
  maxGuests: number;
  image: string;
  badge: string;
  description: string;
  longDescription: string;
  amenities: string[];
  includes: { name: string; iconName: string }[];
  altitude: string;
  bestTime: string;
  itinerary: { 
    day: number; 
    title: string; 
    desc: string;
    highlights?: string[];
    meals?: string;
    stay?: string;
  }[];
  exclusions?: string[];
  route?: string[];
}

export const packagesList: PackageItem[] = [
  {
    id: 'chopta-trek',
    num: '01',
    title: 'Chopta-Tungnath Summit Trek & Celestial Camp',
    region: 'Uttarakhand',
    location: 'Chopta, Uttarakhand',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    vibe: 'Adventure',
    difficulty: 'Moderate',
    price: 12499,
    maxGuests: 6,
    image: 'https://images.unsplash.com/photo-1589136777351-fd6e473e09a5?q=80&w=1200&auto=format&fit=crop',
    badge: "Trekker's Choice",
    altitude: '3,680m Peak',
    bestTime: 'Sep to Nov, Jan to Apr',
    route: ['Rishikesh (372m)', 'Devprayag Confluence (475m)', 'Chopta Base (2,680m)', 'Tungnath Temple (3,680m)', 'Chandrashila Peak (4,000m)'],
    description: "Conquer the sacred ridge trail leading to the world's highest Shiva temple. Awaken to golden sunrises over Trishul, Nanda Devi & Chaukhamba.",
    longDescription: "Venture deep into the pristine alpine meadows of Kedarnath Wildlife Sanctuary. The journey takes you along stone-laid trails lined with thick rhododendrons and ancient mossy conifers, leading to the world's highest Shiva temple at Tungnath. Experience authentic slow living in premium heated eco-resort chalets with traditional bukhari warmth and home-cooked Garhwali meals.",
    amenities: [
      'Certified Mountain Trek Leader',
      'Tested Bukhari Fireplace Warmth',
      'All Organic Garhwali Meals (MAP Plan)',
      'Sub-Zero High Altitude Sleeping Gear',
      'All Forest Permits & Entry Fees Included',
      'Private 4x4 Hill Road Assistance'
    ],
    includes: [
      { name: 'Hill Chauffeur', iconName: 'Car' },
      { name: 'Pahadi Hearth Meals', iconName: 'UtensilsCrossed' },
      { name: 'Heated Chalet', iconName: 'Tent' },
      { name: 'Native Guide', iconName: 'Guide' }
    ],
    exclusions: [
      'Personal trekking boots & thermal jackets (available for local hire)',
      'En-route transit lunch & highway cafe snacks',
      '5% GST (shown transparently at checkout)',
      'Insurance & emergency medical evacuation'
    ],
    itinerary: [
      { 
        day: 1, 
        title: 'Scenic Drive along Alaknanda & Arrival at Chopta', 
        desc: 'Depart early through the sacred confluences of Devprayag and Rudraprayag. Climb into the deodar forests of Chopta (2,680m). Settle into your handcrafted wooden chalet, sip piping hot rhododendron chai, and gather around the roaring bukhari woodfire.',
        highlights: ['Alaknanda River Gorge Drive', 'Chopta Pine Forest Arrival', 'Evening Bukhari Woodfire & Kumaoni Dinner'],
        meals: 'Traditional Garhwali Dinner & Welcome Herbal Tea',
        stay: 'Deodar Glade Heated Chalet (2,680m)'
      },
      { 
        day: 2, 
        title: 'Sacred Ascent to Tungnath Temple & Chandrashila Peak', 
        desc: 'Begin early with headlamps along the ancient stone-cobbled trail through blooming rhododendron glades. Reach the 1,000-year-old Tungnath Temple (3,680m), then push to Chandrashila Summit (4,000m) for an awe-inspiring 360-degree panorama of Trishul, Nanda Devi, and Chaukhamba.',
        highlights: ['Ancient Stone Trail to Tungnath', 'Chandrashila 4,000m 360° Summit Panorama', 'Mountain Packed Picnic & Hot Soup'],
        meals: 'Organic Millet Breakfast, Trail Lunch & Evening Bonfire Stew',
        stay: 'Deodar Glade Heated Chalet (2,680m)'
      },
      { 
        day: 3, 
        title: 'Deoriatal Emerald Lake Hike & Bugyal Meadows', 
        desc: 'A short scenic drive down to the terraced village of Sari. Ascend the peaceful 2.5km forest trail to Deoriatal Lake, famed for the mirror reflection of Chaukhamba peaks in its crystal waters. Enjoy a peaceful afternoon of mountain meditation and photography.',
        highlights: ['Sari Village Stone Hamlets', 'Chaukhamba Peak Mirror Reflection', 'High Altitude Meadow Photography'],
        meals: 'Fresh Pahadi Breakfast & Traditional Kumaoni Feast',
        stay: 'Deodar Glade Heated Chalet (2,680m)'
      },
      { 
        day: 4, 
        title: 'Celestial Golden Sunrise & Farewell Return', 
        desc: 'Wake to a crisp mountain sunrise painting the Himalayan peaks in molten gold. Savor a farewell breakfast of organic pahadi parathas, wild honey, and mountain coffee before starting your descent back towards Rishikesh / Haridwar.',
        highlights: ['Alpenglow Sunrise Photography', 'Organic Orchard Parathas', 'Comfortable Hill Descent'],
        meals: 'Farm-Fresh Himalayan Breakfast',
        stay: 'Check-out & Journey Home'
      }
    ]
  },
  {
    id: 'almora-wellness',
    num: '02',
    title: 'Bohemian Wellness, Yoga & Forest Sanctuary',
    region: 'Uttarakhand',
    location: 'Almora, Uttarakhand',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    vibe: 'Wellness',
    difficulty: 'Easy',
    price: 18999,
    maxGuests: 4,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
    badge: 'Deep Rejuvenation',
    altitude: '1,860m',
    bestTime: 'Year-Round',
    route: ['Kathgodam (554m)', 'Bhowali Fruit Belt (1,654m)', 'Almora Pine Ridge (1,860m)', 'Binsar Sanctuary Edge (2,200m)'],
    description: 'Heal your body and soul within serene pine forests facing Nanda Devi. Includes daily sunrise Hatha yoga, Ayurvedic consultations, and forest bathing.',
    longDescription: 'Heal your body and soul within pristine pine forest glades facing the high snow peaks of Nanda Devi. Savor traditional Kumaoni organic dishes prepared on open clay hearths, receive customized Ayurvedic consultations, and take quiet forest walks to reconnect with ancestral mountain rhythms.',
    amenities: [
      'Certified Hatha Yoga Master',
      'Daily Sunrise Meditation on Ridge',
      'Farm-to-Table Organic Kumaoni Meals',
      'Cedar Forest Herbal Sauna Session',
      'Private Ayurvedic Wellness Consultation'
    ],
    includes: [
      { name: 'Hill Transit', iconName: 'Car' },
      { name: 'Organic Cuisine', iconName: 'UtensilsCrossed' },
      { name: 'Heritage Villa', iconName: 'Tent' },
      { name: 'Yoga & Spa', iconName: 'Sparkles' }
    ],
    exclusions: [
      'Personal yoga mats and specialized props (studio mats provided)',
      'Additional private therapeutic massages beyond included session',
      '5% GST (shown transparently at checkout)'
    ],
    itinerary: [
      { 
        day: 1, 
        title: 'Welcome Sound-Bath & Silent Settling', 
        desc: 'Arrive at our stone-clad ridge villa. Participate in a welcome botanical oil inhalation, settle into your wooden chalet, and enjoy a grounding sunset crystal sound bath.',
        highlights: ['Herbal Welcome Drink', 'Botanical Oil Inhalation', 'Sunset Tibetan Singing Bowls'],
        meals: 'Organic Ayurvedic Dinner',
        stay: 'Ridge Forest Glass Cabin'
      },
      { 
        day: 2, 
        title: 'Sunrise Hatha & Kumaoni Culinary Workshop', 
        desc: 'Begin with daily sunrise Hatha yoga in the pine glades. Afternoon traditional wood-fired Kumaoni culinary workshop using hand-ground local herbs and home-churned butter.',
        highlights: ['90-min Sunrise Asana Flow', 'Clay Stove Cooking Workshop', 'Herbal Infusion Tea Tasting'],
        meals: 'Sattvic Breakfast, Farm Lunch & Dinner',
        stay: 'Ridge Forest Glass Cabin'
      },
      { 
        day: 3, 
        title: 'Silent Forest Ridge Walk & Herbal Steam', 
        desc: 'Embark on a mindful silent hiking path along the ridge lines. Complete the afternoon with a private session in our local cedar wood sauna and customized herbal compression therapy.',
        highlights: ['Shinrin-yoku Forest Bathing', 'Cedar Wood Herbal Sauna', 'Aromatherapy Compression'],
        meals: 'Nutrient-Dense Organic Meals',
        stay: 'Ridge Forest Glass Cabin'
      },
      { 
        day: 4, 
        title: 'Pranayama Masterclass & Astronomy Gaze', 
        desc: 'Deepen your breathing with an advanced morning Pranayama session. Spend the evening under the incredibly clear night skies on our private stargazing deck.',
        highlights: ['Pranayama Breathwork Flow', 'Cosmic Stargazing Deck', 'Sound Meditation'],
        meals: 'Fresh Orchard Breakfast & Kumaoni Feast',
        stay: 'Ridge Forest Glass Cabin'
      },
      { 
        day: 5, 
        title: 'Gratitude Fire Circle & Farewell', 
        desc: 'Conclude your healing journey with a traditional sun fire gratitude ceremony, exchange journals, and enjoy a farm-to-table organic brunch before check-out.',
        highlights: ['Sun Fire Havan Ceremony', 'Ayurvedic Departure Goodie Bag', 'Smooth Mountain Transfer'],
        meals: 'Wholesome Farewell Brunch',
        stay: 'Check-out & Return Journey'
      }
    ]
  },
  {
    id: 'munsiyari-sky',
    num: '03',
    title: 'Munsiyari Celestial Dark-Sky & Panchachuli Expedition',
    region: 'Uttarakhand',
    location: 'Munsiyari, Uttarakhand',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    vibe: 'Celestial',
    difficulty: 'Easy',
    price: 24500,
    maxGuests: 4,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
    badge: 'Stargazer Edition',
    altitude: '2,200m Base / 3,200m Peak',
    bestTime: 'Oct to May',
    route: ['Kathgodam (554m)', 'Almora (1,860m)', 'Birthi Falls (2,100m)', 'Munsiyari Plateau (2,200m)', 'Khaliya Top (3,200m)'],
    description: 'Retreat to a high-altitude stone cabin directly facing the colossal five peaks of Panchachuli. Features computer-guided telescope viewing under Bortle 1 dark skies.',
    longDescription: 'Retreat to a high-altitude stone cabin directly facing the colossal five peaks of the Panchachuli range. Designed specifically for astronomy lovers and astrophotographers, this experiential package pairs private, computer-guided telescopic viewings with quiet high-altitude slow travel.',
    amenities: [
      'High-Grade 8-inch Motorized Reflector Telescope',
      'Certified Astrophotographer Host & Guide',
      'Handcrafted Stone Lodge Facing 5 Peaks',
      'Daily Kumaoni Bhatt Ki Churkani & Local Breads',
      'Guided Khaliya Top Alpine Meadow Trek'
    ],
    includes: [
      { name: '4x4 Chauffeur', iconName: 'Car' },
      { name: 'Kumaoni Dining', iconName: 'UtensilsCrossed' },
      { name: 'Stone Lodge', iconName: 'Tent' },
      { name: 'Stargazer Deck', iconName: 'Coffee' }
    ],
    exclusions: [
      'Camera tripod and DSLR body (adapters provided)',
      'Lunch at highway stopovers',
      '5% GST (shown transparently at checkout)'
    ],
    itinerary: [
      { 
        day: 1, 
        title: 'Arrival at the Panchachuli Sanctuary', 
        desc: 'Take a scenic hill ride up to Munsiyari via the roaring Birthi Falls. Check in to our bespoke stone lodge, warm up by the stone fireplace, and get your first stunning sunset look at the colossus peaks.',
        highlights: ['Birthi Waterfall Stop', 'Panchachuli Sunset Alpenglow', 'Bukhari Hearth Dinner'],
        meals: 'Warm Kumaoni Welcome Dinner',
        stay: 'Panchachuli Vista Stone Lodge'
      },
      { 
        day: 2, 
        title: 'Astrophotography Setup & Village Heritage Walk', 
        desc: 'Explore the local traditional Johar valley hamlets of Munsiyari. In the afternoon, calibrate camera sensors and mount optics for deep sky tracking.',
        highlights: ['Johar Valley Tribal Heritage Walk', 'Optics & Telescope Alignment Session', 'Milky Way Core Observation'],
        meals: 'Himalayan Organic Breakfast & Dinner',
        stay: 'Panchachuli Vista Stone Lodge'
      },
      { 
        day: 3, 
        title: 'Khaliya Top Alpine Ridge Trek (3,200m)', 
        desc: 'Ascend through dense oak and rhododendron glades to Khaliya Top. Behold the immense five peaks standing right in front of you. Set up the portable tracker for twilight planetary observation.',
        highlights: ['Panoramic Khaliya Top Ridge Walk', 'Saturn & Jupiter Ring Viewing', 'Alpine Packed Picnic'],
        meals: 'Trail Breakfast, Packed Summit Lunch, Lodge Dinner',
        stay: 'Panchachuli Vista Stone Lodge'
      },
      { 
        day: 4, 
        title: 'Glacier Stream Picnic & Local Wool Crafts', 
        desc: 'Enjoy a picnic lunch by a cold glacier-fed stream. Spend the afternoon meeting local Kumaoni weavers and learn the art of traditional angora wool hand-weaving.',
        highlights: ['Glacial Stream Relaxation', 'Kumaoni Angora Weaving Demonstration', 'Night Sky Long-Exposure Photography'],
        meals: 'Riverside Lunch & Farm Dinner',
        stay: 'Panchachuli Vista Stone Lodge'
      },
      { 
        day: 5, 
        title: 'Milam Valley Views & 7-Course Feast', 
        desc: 'Gaze into the legendary Milam valley gorge. Savor a 7-course Kumaoni heritage dinner featuring locally gathered wild spices, hand-churned dairy, and organic high-altitude millets.',
        highlights: ['Milam Gorge Viewpoint', '7-Course Kumaoni Royal Meal', 'Farewell Bonfire & Celestial Quiz'],
        meals: 'Authentic 7-Course Heritage Feast',
        stay: 'Panchachuli Vista Stone Lodge'
      },
      { 
        day: 6, 
        title: 'Golden Peak Sunrise & Mountain Descent', 
        desc: 'Catch a glorious golden morning sunrise over the five peaks, enjoy a fresh apple juice breakfast, and return via private chauffeur transit.',
        highlights: ['Final Panchachuli Dawn Gaze', 'Fresh Orchard Juice Breakfast', 'Private Descent Chauffeur'],
        meals: 'Orchard Breakfast',
        stay: 'Departure & Return Journey'
      }
    ]
  }
];
