import type { Service } from '~/types/service'

export const mockServices: Service[] = [
  // Kayaks
  {
    id: 'kayak-single-recreational',
    name: 'Single Recreational Kayak',
    category: 'kayak',
    description: 'Perfect for beginners and casual paddlers. These stable, easy-to-maneuver kayaks are ideal for exploring calm waters and enjoying a relaxing day on the lake.',
    shortDescription: 'Stable and easy-to-paddle kayak perfect for beginners',
    images: [
      '/images/services/kayak-single-recreational-1.jpg',
      '/images/services/kayak-single-recreational-2.jpg'
    ],
    pricing: {
      hourly: 25,
      halfDay: 45,
      fullDay: 65,
      weekly: 350
    },
    specifications: {
      capacity: 1,
      length: '10 ft',
      weight: '45 lbs',
      skillLevel: 'all'
    },
    availability: {
      seasonal: true,
      startDate: '2024-04-01',
      endDate: '2024-10-31'
    },
    features: [
      'Adjustable seat',
      'Storage compartment',
      'Paddle included',
      'Life jacket included',
      'Stable hull design'
    ],
    popular: true
  },
  {
    id: 'kayak-tandem',
    name: 'Tandem Kayak',
    category: 'kayak',
    description: 'Share the adventure with a friend or family member in our comfortable tandem kayaks. Great for couples or parent-child combinations.',
    shortDescription: 'Two-person kayak perfect for couples and families',
    images: [
      '/images/services/kayak-tandem-1.jpg',
      '/images/services/kayak-tandem-2.jpg'
    ],
    pricing: {
      hourly: 40,
      halfDay: 70,
      fullDay: 95,
      weekly: 500
    },
    specifications: {
      capacity: 2,
      length: '14 ft',
      weight: '65 lbs',
      skillLevel: 'all'
    },
    availability: {
      seasonal: true,
      startDate: '2024-04-01',
      endDate: '2024-10-31'
    },
    features: [
      'Two adjustable seats',
      'Multiple storage compartments',
      'Two paddles included',
      'Two life jackets included',
      'Enhanced stability'
    ]
  },
  {
    id: 'kayak-fishing',
    name: 'Fishing Kayak',
    category: 'kayak',
    description: 'Specialized kayaks designed for anglers with rod holders, tackle storage, and enhanced stability for casting and reeling in fish.',
    shortDescription: 'Angler-focused kayak with fishing-specific features',
    images: [
      '/images/services/kayak-fishing-1.jpg',
      '/images/services/kayak-fishing-2.jpg'
    ],
    pricing: {
      hourly: 35,
      halfDay: 60,
      fullDay: 85,
      weekly: 450
    },
    specifications: {
      capacity: 1,
      length: '12 ft',
      weight: '55 lbs',
      skillLevel: 'intermediate'
    },
    availability: {
      seasonal: true,
      startDate: '2024-04-01',
      endDate: '2024-11-15'
    },
    features: [
      'Built-in rod holders',
      'Tackle storage compartments',
      'Anchor system',
      'Paddle included',
      'Life jacket included',
      'Fish finder mount ready'
    ],
    featured: true
  },

  // Canoes
  {
    id: 'canoe-family',
    name: 'Family Canoe',
    category: 'canoe',
    description: 'Spacious canoes perfect for family outings. These stable vessels can accommodate 2-3 people comfortably with plenty of room for gear and supplies.',
    shortDescription: 'Roomy canoe ideal for family adventures',
    images: [
      '/images/services/canoe-family-1.jpg',
      '/images/services/canoe-family-2.jpg'
    ],
    pricing: {
      hourly: 45,
      halfDay: 75,
      fullDay: 105,
      weekly: 550
    },
    specifications: {
      capacity: 3,
      length: '16 ft',
      weight: '75 lbs',
      skillLevel: 'all'
    },
    availability: {
      seasonal: true,
      startDate: '2024-04-15',
      endDate: '2024-10-15'
    },
    features: [
      'Three bench seats',
      'Large storage capacity',
      'Two paddles included',
      'Three life jackets included',
      'Portage yoke'
    ],
    popular: true
  },
  {
    id: 'canoe-expedition',
    name: 'Expedition Canoe',
    category: 'canoe',
    description: 'Heavy-duty canoes built for longer trips and challenging waters. Perfect for experienced paddlers planning multi-day adventures.',
    shortDescription: 'Durable canoe designed for extended wilderness trips',
    images: [
      '/images/services/canoe-expedition-1.jpg',
      '/images/services/canoe-expedition-2.jpg'
    ],
    pricing: {
      halfDay: 85,
      fullDay: 125,
      weekly: 650
    },
    specifications: {
      capacity: 2,
      length: '17 ft',
      weight: '85 lbs',
      skillLevel: 'advanced'
    },
    availability: {
      seasonal: true,
      startDate: '2024-05-01',
      endDate: '2024-09-30'
    },
    features: [
      'Reinforced hull',
      'Extra storage capacity',
      'Two paddles included',
      'Two life jackets included',
      'Portage yoke',
      'Gear tie-downs'
    ]
  },

  // Paddleboards
  {
    id: 'sup-allround',
    name: 'All-Around SUP',
    category: 'paddleboard',
    description: 'Versatile stand-up paddleboards perfect for beginners and recreational paddlers. Stable and forgiving design makes learning easy.',
    shortDescription: 'Beginner-friendly paddleboard for all skill levels',
    images: [
      '/images/services/sup-allround-1.jpg',
      '/images/services/sup-allround-2.jpg'
    ],
    pricing: {
      hourly: 30,
      halfDay: 50,
      fullDay: 70,
      weekly: 375
    },
    specifications: {
      capacity: 1,
      length: '10.5 ft',
      weight: '25 lbs',
      skillLevel: 'all'
    },
    availability: {
      seasonal: true,
      startDate: '2024-05-01',
      endDate: '2024-09-30'
    },
    features: [
      'Wide stable platform',
      'Adjustable paddle included',
      'Life jacket included',
      'Deck bungee storage',
      'Carry handle'
    ],
    popular: true
  },
  {
    id: 'sup-yoga',
    name: 'Yoga SUP',
    category: 'paddleboard',
    description: 'Extra-wide and stable paddleboards specifically designed for yoga practice on the water. Includes yoga mat attachment points.',
    shortDescription: 'Specialized paddleboard designed for water yoga',
    images: [
      '/images/services/sup-yoga-1.jpg',
      '/images/services/sup-yoga-2.jpg'
    ],
    pricing: {
      hourly: 35,
      halfDay: 60,
      fullDay: 80
    },
    specifications: {
      capacity: 1,
      length: '11 ft',
      weight: '30 lbs',
      skillLevel: 'beginner'
    },
    availability: {
      seasonal: true,
      startDate: '2024-06-01',
      endDate: '2024-09-15'
    },
    features: [
      'Extra-wide platform',
      'Yoga mat attachment',
      'Adjustable paddle included',
      'Life jacket included',
      'Non-slip deck pad'
    ]
  },

  // Boats
  {
    id: 'boat-fishing-14ft',
    name: '14ft Fishing Boat',
    category: 'boat',
    description: 'Aluminum fishing boat with outboard motor, perfect for serious anglers. Includes fish finder, rod holders, and live well.',
    shortDescription: 'Motorized fishing boat with angling equipment',
    images: [
      '/images/services/boat-fishing-14ft-1.jpg',
      '/images/services/boat-fishing-14ft-2.jpg'
    ],
    pricing: {
      halfDay: 150,
      fullDay: 225,
      weekly: 1200
    },
    specifications: {
      capacity: 4,
      length: '14 ft',
      weight: '450 lbs',
      skillLevel: 'intermediate'
    },
    availability: {
      seasonal: true,
      startDate: '2024-04-15',
      endDate: '2024-10-31'
    },
    features: [
      '25HP outboard motor',
      'Fish finder/GPS',
      'Rod holders',
      'Live well',
      'Anchor system',
      'Life jackets included',
      'Fuel included'
    ],
    featured: true
  },
  {
    id: 'boat-pontoon',
    name: 'Pontoon Boat',
    category: 'boat',
    description: 'Spacious pontoon boat perfect for family gatherings and leisurely cruising. Comfortable seating for up to 8 people.',
    shortDescription: 'Family-friendly pontoon boat for group outings',
    images: [
      '/images/services/boat-pontoon-1.jpg',
      '/images/services/boat-pontoon-2.jpg'
    ],
    pricing: {
      halfDay: 200,
      fullDay: 300,
      weekly: 1500
    },
    specifications: {
      capacity: 8,
      length: '20 ft',
      weight: '1200 lbs',
      skillLevel: 'beginner'
    },
    availability: {
      seasonal: true,
      startDate: '2024-05-15',
      endDate: '2024-09-30'
    },
    features: [
      '40HP outboard motor',
      'Comfortable seating for 8',
      'Bimini top for shade',
      'Bluetooth stereo',
      'Cooler storage',
      'Life jackets included',
      'Fuel included'
    ],
    popular: true
  }
]