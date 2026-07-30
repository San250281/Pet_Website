import { ServiceItem, Provider, Cafe, CommunityPost, Testimonial, UserPetRecord } from '../types';

export const INDIAN_CITIES = [
  'Bengaluru',
  'Mumbai',
  'Delhi NCR',
  'Pune',
  'Hyderabad',
  'Chennai',
  'Kolkata'
];

export const PET_SERVICES: ServiceItem[] = [
  {
    id: 'grooming',
    title: 'Grooming',
    icon: '🐶',
    color: '#FF6B35',
    lightBg: '#FFF2EC',
    tag: 'Popular',
    priceRange: '₹799 - ₹2,499',
    shortDesc: 'Certified home & salon grooming, therapeutic baths, hair styling and nail care.',
    longDesc: 'Treat your furry friend to a relaxing spa day at home or top-rated salons with gentle stress-free coat care, nail trimming, and coat conditioning.',
    badge: 'Doorstep Available',
    popularFeatures: ['Anti-Tick Organic Bath', 'Full Body Hair Styling', 'Ear Cleaning & Nail Clipping', 'Shed-Control Treatment'],
    illustrationUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'boarding',
    title: 'Boarding & Daycare',
    icon: '🏠',
    color: '#3BB273',
    lightBg: '#EBF8F1',
    tag: '5★ Verified',
    priceRange: '₹499 - ₹1,899 / day',
    shortDesc: 'Cage-free luxury resorts & vetted home hosts with 24/7 camera access.',
    longDesc: 'When you are away, your pet stays in loving cage-free homes or air-conditioned luxury resorts with personalized meals and daily updates.',
    badge: 'Live CCTV Access',
    popularFeatures: ['Cage-Free Play Area', 'Custom Meal Plans', 'Daily Video Updates', 'Emergency Vet On-Call'],
    illustrationUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'walking',
    title: 'Dog Walking',
    icon: '🚶',
    color: '#6C63FF',
    lightBg: '#F0EFFE',
    tag: 'GPS Tracked',
    priceRange: '₹299 - ₹799 / walk',
    shortDesc: 'Professional walkers with live GPS tracking, route maps & poop disposal.',
    longDesc: 'Energetic 30-minute to 60-minute neighborhood walks with real-time GPS tracking and live photo notifications sent right to your phone.',
    badge: 'Live GPS Map',
    popularFeatures: ['Real-time Walk Tracking', 'Paws Wiped Post Walk', 'Pee & Poop Alerts', 'Individual or Duo Walks'],
    illustrationUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'training',
    title: 'Behavioral Training',
    icon: '🎓',
    color: '#F59E0B',
    lightBg: '#FEF3C7',
    tag: 'Positive Only',
    priceRange: '₹1,200 - ₹12,000 / package',
    shortDesc: 'Certified trainers for puppy basic obedience, leash training & anxiety.',
    longDesc: 'Force-free, positive reinforcement methods tailored to your pet’s unique personality. Available for home visits and group sessions.',
    badge: 'KCI Certified',
    popularFeatures: ['Puppy Potty Training', 'Leash Pulling Correction', 'Separation Anxiety Care', 'Socialization Drills'],
    illustrationUrl: 'https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'vet',
    title: 'Vet Consultation',
    icon: '🩺',
    color: '#EC4899',
    lightBg: '#FCE7F3',
    tag: '24/7 Urgent Care',
    priceRange: '₹399 - ₹1,499',
    shortDesc: 'Instant tele-consultations, door-step vet visits, and clinic appointments.',
    longDesc: 'Connect with top licensed veterinarians in under 10 minutes for video consultations or schedule home visits for vaccinations and health checkups.',
    badge: 'Under 10 Min Call',
    popularFeatures: ['Instant Video Call', 'Home Visit Doctor', 'Digital Prescription', 'Follow-up Chat Free'],
    illustrationUrl: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'cafes',
    title: 'Pet Friendly Cafes',
    icon: '☕',
    color: '#8B5CF6',
    lightBg: '#F3E8FF',
    tag: 'Verified Vibe',
    priceRange: 'Free Reservations',
    shortDesc: 'Curated cafes with off-leash patios, pupcups, and special doggy menus.',
    longDesc: 'Discover and reserve tables at pet-loving eateries across your city. Enjoy complimentary pupcups and safe, welcoming atmospheres.',
    badge: 'Free Pupcups',
    popularFeatures: ['Custom Doggy Menu', 'Off-Leash Play Zone', 'Fresh Water Station', 'Instant Table Booking'],
    illustrationUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'insurance',
    title: 'Pet Health Insurance',
    icon: '🛡',
    color: '#06B6D4',
    lightBg: '#CFFAFE',
    tag: 'Cashless',
    priceRange: 'Starts @ ₹199/month',
    shortDesc: 'Cashless coverage for surgeries, accidents, illness & third-party liability.',
    longDesc: 'Protect your pet and wallet against unexpected medical emergencies with comprehensive coverage up to ₹5,000,000 across partner hospitals.',
    badge: '100% Cashless',
    popularFeatures: ['Surgeries & Hospitalization', 'OPD & Diagnostics Cover', 'Third-Party Liability', 'Pre-existing Conditions Option'],
    illustrationUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'community',
    title: 'Pet Parents Community',
    icon: '❤️',
    color: '#EF4444',
    lightBg: '#FEE2E2',
    tag: '100k+ Active',
    priceRange: '100% Free Forever',
    shortDesc: 'Join local species clubs, adoption drives, Q&A forums & breed meetups.',
    longDesc: 'Connect with thousands of compassionate pet parents in your neighborhood. Share photos, ask health questions, and organize playdates.',
    badge: 'Verified Parents',
    popularFeatures: ['Breed Specific Groups', 'Local Park Playdates', 'Verified Vet Answers', 'Adoption Marketplace'],
    illustrationUrl: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'vaccination',
    title: 'Digital Health Vault',
    icon: '💉',
    color: '#10B981',
    lightBg: '#D1FAE5',
    tag: 'Smart Sync',
    priceRange: 'Free Digital Passport',
    shortDesc: 'Automated vaccination reminders, digital medical history & microchip sync.',
    longDesc: 'Never miss a vaccine booster again. Store all prescriptions, blood reports, and deworming logs in one secure cloud vault.',
    badge: 'WhatsApp Reminders',
    popularFeatures: ['Auto Vaccine Reminders', 'Digital Health Passport', 'Microchip ID Storage', 'One-Click Vet Share'],
    illustrationUrl: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=600'
  }
];

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: 'p1',
    name: 'Dr. Ananya Sharma',
    roleTitle: 'Senior Veterinary Surgeon (B.V.Sc & A.H)',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
    category: 'Vet',
    rating: 4.95,
    reviewCount: 384,
    experienceYears: 11,
    distanceKm: 1.8,
    city: 'Bengaluru',
    area: 'Indiranagar',
    priceInr: 699,
    priceUnit: 'per consultation',
    availabilityStatus: 'Available Today',
    verified: true,
    bio: 'Feline & Canine Specialist with 11+ years experience in preventive care and emergency medicine. Soft gentle handling technique.',
    badges: ['Top Rated Vet', 'Emergency Specialist', 'Home Visit Ready'],
    servicesOffered: ['Tele-Consultation', 'Home Health Check', 'Vaccinations', 'Dental Assessment']
  },
  {
    id: 'p2',
    name: 'Pawsome Haven & Spa',
    roleTitle: 'Certified Master Pet Stylist',
    photo: 'https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&q=80&w=300',
    category: 'Grooming',
    rating: 4.9,
    reviewCount: 520,
    experienceYears: 8,
    distanceKm: 2.4,
    city: 'Bengaluru',
    area: 'Koramangala',
    priceInr: 1299,
    priceUnit: 'full grooming package',
    availabilityStatus: 'Available Today',
    verified: true,
    bio: 'Organic gentle shampoo spa, customized breed haircuts, and ear/eye hygiene in an ultra-clean, soothing environment.',
    badges: ['Certified Master Stylist', 'Cruelty Free', 'Doorstep Mobile Van'],
    servicesOffered: ['Full Body Grooming', 'Medicated Tick Bath', 'De-Shedding Care', 'Nail Dremeling']
  },
  {
    id: 'p3',
    name: 'Rohan Deshmukh',
    roleTitle: 'Canine Behavioral Specialist',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    category: 'Training',
    rating: 4.88,
    reviewCount: 210,
    experienceYears: 7,
    distanceKm: 3.2,
    city: 'Mumbai',
    area: 'Bandra West',
    priceInr: 1500,
    priceUnit: 'per 60-min session',
    availabilityStatus: 'Booking Fast',
    verified: true,
    bio: 'Positive reinforcement trainer certified by UK Kennel Club. Specialized in reactivity, separation anxiety, and leash manners.',
    badges: ['KCI Certified', 'Positive Reinforcement', 'Agility Coach'],
    servicesOffered: ['Puppy Foundation', 'Leash Etiquette', 'Separation Anxiety Care', 'Guard Dog Conditioning']
  },
  {
    id: 'p4',
    name: 'Villa De Paws Resort',
    roleTitle: 'Luxury Pet Boarding & Daycare',
    photo: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=300',
    category: 'Boarding',
    rating: 4.97,
    reviewCount: 640,
    experienceYears: 9,
    distanceKm: 4.1,
    city: 'Delhi NCR',
    area: 'Gurugram Phase 5',
    priceInr: 899,
    priceUnit: 'per night',
    availabilityStatus: 'Available Today',
    verified: true,
    bio: '2-acre lush green cage-free retreat with splash pool, individual climate-controlled suites, and 24/7 webcams.',
    badges: ['Splash Pool', '24/7 CCTV Feed', 'Doctor On Premises'],
    servicesOffered: ['Overnight Boarding', 'Daycare Socials', 'Grooming Combo', 'Special Medical Care']
  },
  {
    id: 'p5',
    name: 'Vikram "Pawsome" Nair',
    roleTitle: 'Certified Professional Dog Walker',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    category: 'Walking',
    rating: 4.92,
    reviewCount: 185,
    experienceYears: 4,
    distanceKm: 0.9,
    city: 'Bengaluru',
    area: 'HSR Layout',
    priceInr: 349,
    priceUnit: '30-min GPS walk',
    availabilityStatus: 'Available Today',
    verified: true,
    bio: 'Avid pet lover and marathoner. Every walk includes real-time GPS tracking, hydration stops, paw cleaning, and energetic playtime.',
    badges: ['GPS Verified', 'First-Aid Certified', 'Punctual Guarantee'],
    servicesOffered: ['Solo Power Walk', 'Sniffari Exploration', 'Senior Dog Stroll', 'Puppy Potty Break']
  }
];

export const MOCK_CAFES: Cafe[] = [
  {
    id: 'c1',
    name: 'The Snoopy Bistro & Garden',
    city: 'Bengaluru',
    area: 'Indiranagar',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewCount: 420,
    address: '100 Feet Road, 12th Main, Indiranagar',
    priceForTwo: 1200,
    petPolicy: {
      offLeashZone: true,
      pupMenu: true,
      waterBowls: true,
      outdoorSeating: true,
      indoorAllowed: true
    },
    features: ['Complimentary Pupcup', 'Agility Obstacles', 'Doggy Birthday Cakes', 'Free WiFi'],
    couponCode: 'SNOOPYFREE',
    discountText: 'Get 1 Free Doggy Cupcakes on orders above ₹800'
  },
  {
    id: 'c2',
    name: 'Barking Cats Cafe & Lounge',
    city: 'Mumbai',
    area: 'Bandra West',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewCount: 310,
    address: 'Carter Road, Near Amphitheatre, Bandra',
    priceForTwo: 1400,
    petPolicy: {
      offLeashZone: false,
      pupMenu: true,
      waterBowls: true,
      outdoorSeating: true,
      indoorAllowed: true
    },
    features: ['Sea View Seating', 'Chicken Liver Patties', 'Vet Approved Desserts'],
    couponCode: 'BANDRAPAWS',
    discountText: '15% Off Total Bill for Petlynk Users'
  },
  {
    id: 'c3',
    name: 'Paws & Beans Artisan Roastery',
    city: 'Delhi NCR',
    area: 'Hauz Khas Village',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=600',
    rating: 4.85,
    reviewCount: 280,
    address: '24A Lake View, Hauz Khas Village',
    priceForTwo: 1000,
    petPolicy: {
      offLeashZone: true,
      pupMenu: true,
      waterBowls: true,
      outdoorSeating: true,
      indoorAllowed: true
    },
    features: ['Special Goat Milk Chiller', 'Pet Photo Booth', 'Shaded Lawn'],
    couponCode: 'HKVPAWS',
    discountText: 'Free Doggy Peanut Butter Cookie'
  }
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post1',
    authorName: 'Priya & Milo',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    authorPet: 'Golden Retriever (2 yrs)',
    timeAgo: '2 hours ago',
    content: 'Milo completed his 6th hydrotherapy session today! Thanks to Petlynk for connecting us with Dr. Sharma. His hip dysplasia symptoms have reduced significantly!',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600',
    likes: 184,
    commentsCount: 29,
    shares: 12,
    category: 'Health & Q&A',
    isLiked: false,
    commentsList: [
      { id: 'c1', author: 'Rahul V.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100', text: 'Milo looks so happy! How often do you go for hydrotherapy?', timeAgo: '1 hour ago' },
      { id: 'c2', author: 'Dr. Ananya', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100', text: 'So glad to see Milo thriving! Keep up the gentle warmups before swims.', timeAgo: '45 mins ago' }
    ]
  },
  {
    id: 'post2',
    authorName: 'Karan & Leo',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    authorPet: 'Beagle (1 yr)',
    timeAgo: '5 hours ago',
    content: 'Organizing a Beagle meetup in Cubbon Park, Bengaluru this Sunday at 7:30 AM! Coffee and pupcups on me! Who is coming?',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=600',
    likes: 240,
    commentsCount: 54,
    shares: 31,
    category: 'Meetups',
    isLiked: true,
    commentsList: [
      { id: 'c3', author: 'Sneha M.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100', text: 'We are in! Bruno loves playing with Beagles!', timeAgo: '3 hours ago' }
    ]
  },
  {
    id: 'post3',
    authorName: 'Dr. Ramesh K.',
    authorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
    authorPet: 'Chief Veterinary Officer',
    timeAgo: '1 day ago',
    content: '💡 Summer Pet Safety Tip: Always test pavement heat with the back of your hand for 7 seconds. If it feels too hot for you, it will burn your dog’s paws! Stick to early morning or late evening walks.',
    likes: 890,
    commentsCount: 112,
    shares: 420,
    category: 'Pet Care Tips',
    commentsList: []
  }
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Devika Singhania',
    persona: 'Pet Owner',
    petInfo: 'Mom to Bruno (Labrador)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    comment: 'Petlynk is an absolute lifesaver! I booked doorstep grooming and a GPS dog walker while working long shifts in Tech Park. Bruno is calmer and happier than ever.',
    rating: 5,
    verified: true,
    location: 'Bengaluru'
  },
  {
    id: 't2',
    name: 'Dr. Vikram Malhotra',
    persona: 'Veterinarian',
    petInfo: 'Senior Vet & Pet Care Advisor',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=150',
    comment: 'As a vet, Petlynk’s Digital Vaccination Vault makes my work so much easier. Pet owners bring complete digitized medical histories with zero lost paperwork.',
    rating: 5,
    verified: true,
    location: 'Mumbai'
  },
  {
    id: 't3',
    name: 'Rajesh & Simran',
    persona: 'Cafe Owner',
    petInfo: 'Founders of Snoopy Bistro',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    comment: 'Partnering with Petlynk increased our cafe reservations by 300%. The pet parents visiting through the app are so warm, responsible, and friendly!',
    rating: 5,
    verified: true,
    location: 'Delhi NCR'
  },
  {
    id: 't4',
    name: 'Kavita Menon',
    persona: 'Trainer',
    petInfo: 'Canine Behavior Coach',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    comment: 'The booking interface is super sleek. I get dedicated clients who value positive reinforcement training. Instant payouts and calendar sync work flawlessly.',
    rating: 5,
    verified: true,
    location: 'Pune'
  }
];

export const SAMPLE_PET_RECORDS: UserPetRecord[] = [
  {
    id: 'pet_01',
    name: 'Milo',
    species: 'Dog',
    breed: 'Golden Retriever',
    ageYears: 2.5,
    weightKg: 28.5,
    microchipId: '981020004928112',
    photo: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400',
    vaccinations: [
      { name: 'Rabies Booster', dateGiven: '2025-11-10', nextDue: '2026-11-10', status: 'Up to Date' },
      { name: 'DHPP (7-in-1)', dateGiven: '2025-08-15', nextDue: '2026-08-15', status: 'Up to Date' },
      { name: 'Kennel Cough (Bordetella)', dateGiven: '2025-02-10', nextDue: '2026-02-10', status: 'Due Soon' },
      { name: 'Deworming Session #4', dateGiven: '2026-01-05', nextDue: '2026-04-05', status: 'Due Soon' }
    ]
  },
  {
    id: 'pet_02',
    name: 'Luna',
    species: 'Cat',
    breed: 'Persian Longhair',
    ageYears: 1.8,
    weightKg: 4.2,
    microchipId: '981020008819203',
    photo: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    vaccinations: [
      { name: 'Tricat Trio (FVRCP)', dateGiven: '2025-10-01', nextDue: '2026-10-01', status: 'Up to Date' },
      { name: 'Rabies Vaccine', dateGiven: '2025-10-01', nextDue: '2026-10-01', status: 'Up to Date' }
    ]
  }
];

export const VALID_COUPONS = [
  { code: 'PETLYNK100', discountInr: 100, minSpend: 499, description: '₹100 Off on your first service booking' },
  { code: 'FIRSTPET', percent: 20, maxDiscount: 300, minSpend: 500, description: '20% Off up to ₹300' },
  { code: 'CAFEPAWS', discountInr: 150, minSpend: 800, description: '₹150 Off on Pet Friendly Cafe bills' },
  { code: 'VETSAFE', discountInr: 200, minSpend: 600, description: '₹200 Off on Vet Consultations' }
];

export const PARTNER_LOGOS = [
  { name: 'Google Maps GPS', icon: '📍' },
  { name: 'Firebase Cloud', icon: '🔥' },
  { name: 'AWS Cloud', icon: '☁️' },
  { name: 'Royal Canin', icon: '🍖' },
  { name: 'Heads Up For Tails', icon: '🐾' },
  { name: 'Digit Pet Insurance', icon: '🛡️' },
  { name: 'UPI & GPay Payments', icon: '⚡' }
];
