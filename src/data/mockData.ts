import { ServicePackage, Provider, Pet } from '../types';

export const INITIAL_PETS: Pet[] = [
  {
    id: 'pet-1',
    name: 'Cooper',
    type: 'dog',
    breed: 'Golden Retriever',
    age: 3,
    weight: 28,
  },
  {
    id: 'pet-2',
    name: 'Luna',
    type: 'cat',
    breed: 'Maine Coon',
    age: 2,
    weight: 6,
  },
  {
    id: 'pet-3',
    name: 'Biscuit',
    type: 'dog',
    breed: 'Corgi',
    age: 1,
    weight: 11,
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  // Grooming
  {
    id: 'pkg-groom-1',
    serviceType: 'Grooming',
    name: 'Basic Grooming',
    description: 'Includes refreshing bath, double brush-out, nail trimming, and ear cleaning.',
    price: 45,
    durationMin: 60,
    features: ['Bath & Dry', 'Brushing', 'Nail Clipper', 'Ear Clean-out']
  },
  {
    id: 'pkg-groom-2',
    serviceType: 'Grooming',
    name: 'Premium Grooming',
    description: 'Style haircut customized for breed, teeth brushing, sanitary trim, plus standard bath.',
    price: 75,
    durationMin: 90,
    features: ['All Basic Services', 'Full Haircut', 'Teeth Brushing', 'Scented Spray Finish']
  },
  {
    id: 'pkg-groom-3',
    serviceType: 'Grooming',
    name: 'Full Spa & Fluff',
    description: 'Luxury lavender essential oil bath, face trim, paw pad massage, blow dry, and custom styling.',
    price: 110,
    durationMin: 120,
    features: ['All Premium Services', 'Aromatherapy Lavender Bath', 'Paw Massage', 'Gourmet Treat']
  },

  // Boarding
  {
    id: 'pkg-board-1',
    serviceType: 'Boarding',
    name: 'Standard Cozy Suite',
    description: 'Comfortable temperature-controlled single suite with twice daily feeding & walks.',
    price: 50,
    durationMin: 1440, // 24 hours
    features: ['Single Cozy Room', 'Twice Daily Feeding', 'Regular Exercise Runs', 'Nightly Bed Check']
  },
  {
    id: 'pkg-board-2',
    serviceType: 'Boarding',
    name: 'Luxury Executive Suite',
    description: 'Extra spacious cabin, webcam access for pawrents, custom diet prep, and specialized interaction.',
    price: 90,
    durationMin: 1440,
    features: ['Webcam Access', 'Spacious Play Bench', 'Personalized Playtime', 'Gourmet Menu']
  },

  // Pet Sitting
  {
    id: 'pkg-sit-1',
    serviceType: 'Pet Sitting',
    name: 'Quick Check-in Visit',
    description: 'A friendly 30-minute sit-in to feed, water, and play with your pet in their familiar home.',
    price: 25,
    durationMin: 30,
    features: ['Feeding & Fresh Water', 'Litter Box / Yard Scoop', 'Cuddle Time', 'Photo Updates']
  },
  {
    id: 'pkg-sit-2',
    serviceType: 'Pet Sitting',
    name: 'Half Day Companionship',
    description: 'Up to 4 hours of dedicated presence, medication compliance, attention, and sensory walks.',
    price: 55,
    durationMin: 240,
    features: ['4 Hours In-Home Care', 'Feeding & Treats', 'Administering Meds', 'Detailed Activity Log']
  },
  {
    id: 'pkg-sit-3',
    serviceType: 'Pet Sitting',
    name: 'Overnight Guardian Care',
    description: 'Peace of mind with caregiver sleeping over in your home, protecting your pets and property.',
    price: 95,
    durationMin: 720,
    features: ['12 Hour In-Home Overnight', 'Evening & Morning Feeding', 'Mail Collection', 'House Plant Watering']
  },

  // Dog Walking
  {
    id: 'pkg-walk-1',
    serviceType: 'Dog Walking',
    name: 'Single brisk walk',
    description: 'A highly active, personalized 30-minute outdoors exploration for sniffing and healthy stretching.',
    price: 20,
    durationMin: 30,
    features: ['GPS Walking Path Map', 'Fresh Hydration', 'Paws Clean-up', 'Pee & Poop Report']
  },
  {
    id: 'pkg-walk-2',
    serviceType: 'Dog Walking',
    name: 'Weekly Plan (5 Walks)',
    description: 'Pre-scheduled daily walks Monday to Friday at your chosen time slot. Best for busy weeks.',
    price: 85,
    durationMin: 150,
    features: ['5 Individual Walks', 'Persistent Time-Slot Lock', 'Dedicated Constant Caregiver', '15% Discount Applied']
  },
  {
    id: 'pkg-walk-3',
    serviceType: 'Dog Walking',
    name: 'Monthly Plan (Unlimited)',
    description: 'The absolute premium dog fitness bundle. Comprehensive continuous booking across 4 full weeks.',
    price: 310,
    durationMin: 600,
    features: ['20 Fully Logged Walks', 'Flexible Rescheduling', 'Complementary Rain Coat Use', 'Priority Emergencies']
  },

  // Training
  {
    id: 'pkg-train-1',
    serviceType: 'Training',
    name: 'Puppy Socialization',
    description: 'Foundational manners, potty routine tracking, crate security, and positive puppy steps.',
    price: 65,
    durationMin: 60,
    features: ['Potty Training Routine', 'Leash Intro', 'Basic commands (Sit, Stay)', ' socialization review']
  },
  {
    id: 'pkg-train-2',
    serviceType: 'Training',
    name: 'Essential Obedience',
    description: 'Correcting behavior, advanced recall, leash pulling prevention, and situational calm training.',
    price: 85,
    durationMin: 60,
    features: ['Heel & Recall', 'Bark Control Tactics', 'Impulse Management', 'Owner Guideline Booklet']
  },
  {
    id: 'pkg-train-3',
    serviceType: 'Training',
    name: 'Special Behavioral Rehab',
    description: 'Overcoming aggression, intense separation anxiety, and sound phobias with specialized tactics.',
    price: 110,
    durationMin: 90,
    features: ['Detailed psychological profile', 'Safe Exposure Training', 'De-escalation Drills', 'Unlimited support call']
  },

  // Vet Consultation
  {
    id: 'pkg-vet-1',
    serviceType: 'Vet Consultation',
    name: 'General Wellness Wellness',
    description: 'Checking vital organs, weight validation, nutrition assessment, and quick diagnostics.',
    price: 60,
    durationMin: 45,
    features: ['Stethoscope Examination', 'Weight & Pulse Review', 'Dental & Vision Check', 'Prescription Issuance']
  },
  {
    id: 'pkg-vet-2',
    serviceType: 'Vet Consultation',
    name: 'Dental Consultation & Cleaning',
    description: 'Deep audit of gum sensitivity, tartar build-up grading, and specialized hygiene guidelines.',
    price: 90,
    durationMin: 60,
    features: ['Gum Sensitivity Scoring', 'Laser Tartar Analysis', 'Plaque Removal Spray', 'Tonic Supplement']
  },
  {
    id: 'pkg-vet-3',
    serviceType: 'Vet Consultation',
    name: 'Emergency Telehealth Call',
    description: 'On-demand direct video consultation for quick triage, home remedies guidance, or immediate check.',
    price: 35,
    durationMin: 20,
    features: ['Secure High-Def Video Link', 'Triage Protocol Breakdown', 'Chat Logs for ER Reference', 'Priority ER Note']
  }
];

export const INITIAL_PROVIDERS: Provider[] = [
  {
    id: 'prov-1',
    name: 'Dr. Sarah Jenkins',
    specialties: ['Vet Consultation', 'Training'],
    rating: 4.9,
    reviewsCount: 142,
    experienceYears: 8,
    distanceKm: 2.4,
    priceFactor: 1.2,
    photoUrl: 'bg-emerald-100 text-emerald-800',
    bio: 'Licensed DVM with passion for behavioral guidance. Believes every animal deserves respectful vet diagnostics.'
  },
  {
    id: 'prov-2',
    name: 'Marcus Vance',
    specialties: ['Grooming', 'Pet Sitting'],
    rating: 4.8,
    reviewsCount: 98,
    experienceYears: 5,
    distanceKm: 1.1,
    priceFactor: 1.0,
    photoUrl: 'bg-indigo-100 text-indigo-800',
    bio: 'Professional stylist specializing in double coat breeds and nervous pups. Expert groomer with custom spa kits.'
  },
  {
    id: 'prov-3',
    name: 'Emily Rose',
    specialties: ['Dog Walking', 'Pet Sitting', 'Boarding'],
    rating: 4.95,
    reviewsCount: 234,
    experienceYears: 6,
    distanceKm: 0.8,
    priceFactor: 0.95,
    photoUrl: 'bg-amber-100 text-amber-800',
    bio: 'Avid marathon runner and massive dog lover. Your buddy will guaranteed get the finest exercise, hydration, and snaps!'
  },
  {
    id: 'prov-4',
    name: 'Trainer Dave Miller',
    specialties: ['Training'],
    rating: 4.7,
    reviewsCount: 81,
    experienceYears: 12,
    distanceKm: 4.2,
    priceFactor: 1.15,
    photoUrl: 'bg-rose-100 text-rose-800',
    bio: 'Certified Pet Psychologist. Specialist in reactive behaviors, rescue re-homing calibration, and puppy speed-schooling.'
  },
  {
    id: 'prov-5',
    name: 'Jessica Vance',
    specialties: ['Grooming', 'Boarding', 'Vet Consultation'],
    rating: 4.9,
    reviewsCount: 110,
    experienceYears: 7,
    distanceKm: 3.0,
    priceFactor: 1.1,
    photoUrl: 'bg-cyan-100 text-cyan-800',
    bio: 'Expert clinical groomer. Combines custom health screening with beautiful breed cuts to keep style perfectly healthy.'
  }
];

export const TIME_SLOTS = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM'
];
