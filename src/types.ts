export type PetSpecies = 'Dog' | 'Cat' | 'Bird' | 'Other';

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  color: string;
  lightBg: string;
  tag: string;
  priceRange: string;
  shortDesc: string;
  longDesc: string;
  badge?: string;
  popularFeatures: string[];
  illustrationUrl: string;
}

export interface Provider {
  id: string;
  name: string;
  roleTitle: string;
  photo: string;
  category: 'Grooming' | 'Boarding' | 'Walking' | 'Training' | 'Vet' | 'Cafes';
  rating: number;
  reviewCount: number;
  experienceYears: number;
  distanceKm: number;
  city: string;
  area: string;
  priceInr: number;
  priceUnit: string;
  availabilityStatus: 'Available Today' | 'Next Available Tomorrow' | 'Booking Fast';
  verified: boolean;
  bio: string;
  badges: string[];
  servicesOffered: string[];
}

export interface Cafe {
  id: string;
  name: string;
  city: string;
  area: string;
  image: string;
  rating: number;
  reviewCount: number;
  address: string;
  priceForTwo: number;
  petPolicy: {
    offLeashZone: boolean;
    pupMenu: boolean;
    waterBowls: boolean;
    outdoorSeating: boolean;
    indoorAllowed: boolean;
  };
  features: string[];
  couponCode?: string;
  discountText?: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorPet: string;
  timeAgo: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  shares: number;
  category: 'Pet Care Tips' | 'Adoptions' | 'Health & Q&A' | 'Meetups';
  isLiked?: boolean;
  isSaved?: boolean;
  commentsList: Array<{
    id: string;
    author: string;
    avatar: string;
    text: string;
    timeAgo: string;
  }>;
}

export interface Testimonial {
  id: string;
  name: string;
  persona: 'Pet Owner' | 'Veterinarian' | 'Trainer' | 'Cafe Owner';
  petInfo: string;
  avatar: string;
  comment: string;
  rating: number;
  verified: boolean;
  location: string;
}

export interface BookingData {
  petName: string;
  petType: PetSpecies;
  petBreed: string;
  petAge: string;
  serviceId: string;
  packageId: string;
  providerId: string;
  date: string;
  timeSlot: string;
  notes: string;
  address: string;
  city: string;
  phone: string;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'CashAfterService';
  appliedCoupon: string;
  discountAmount: number;
  totalAmount: number;
}

export interface UserPetRecord {
  id: string;
  name: string;
  species: PetSpecies;
  breed: string;
  ageYears: number;
  weightKg: number;
  microchipId: string;
  photo: string;
  vaccinations: Array<{
    name: string;
    dateGiven: string;
    nextDue: string;
    status: 'Up to Date' | 'Due Soon' | 'Overdue';
  }>;
}
