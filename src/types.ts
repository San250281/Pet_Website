export type UserRole = 'owner' | 'provider' | 'admin';

export type ServiceCategory = 'vet' | 'grooming' | 'walking' | 'boarding' | 'training' | 'taxi';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  isHomeService: boolean;
  category: ServiceCategory;
}

export interface ServiceProvider {
  id: string;
  name: string;
  tagline: string;
  category: ServiceCategory;
  rating: number;
  reviewCount: number;
  city: string;
  locality: string;
  address: string;
  distanceKm: number;
  imageUrl: string;
  isVerified: boolean;
  isExpressBooking: boolean;
  offersHomeService: boolean;
  startingPrice: number;
  phone: string;
  email: string;
  about: string;
  operatingHours: string;
  services: ServiceItem[];
  availableSlotsToday: string[];
}

export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'rabbit' | 'other';
  breed: string;
  ageYears: number;
  weightKg: number;
  gender: 'Male' | 'Female';
  imageUrl: string;
  microchipId?: string;
  allergies?: string[];
  notes?: string;
  vaccinations: {
    name: string;
    dateAdministered: string;
    nextDueDate: string;
    status: 'Up to Date' | 'Due Soon' | 'Overdue';
  }[];
}

export type BookingStatus = 'pending' | 'confirmed' | 'en_route' | 'in_progress' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  providerCategory: ServiceCategory;
  serviceId: string;
  serviceName: string;
  petId: string;
  petName: string;
  petSpecies: string;
  date: string;
  timeSlot: string;
  isRecurring: boolean;
  recurringFrequency?: 'Daily' | 'Weekly' | 'Bi-Weekly' | 'Monthly';
  totalAmount: number;
  discountAmount: number;
  finalAmount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'Cash';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  status: BookingStatus;
  statusHistory: {
    status: BookingStatus;
    timestamp: string;
    note: string;
  }[];
  address: string;
  specialInstructions?: string;
  createdAt: string;
  ratingGiven?: number;
  reviewText?: string;
}

export interface AggregatorInquiry {
  id: string;
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  category: 'Aggregator Partnership' | 'Service Provider Onboarding' | 'Customer Support' | 'Franchise & Business' | 'Corporate / Sponsorship';
  company?: string;
  city: string;
  message: string;
  petDetails?: string;
  status: 'New' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minBookingValue: number;
  maxDiscount?: number;
  description: string;
  validTill: string;
  categoryRestriction?: ServiceCategory;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  petName?: string;
  title: string;
  content: string;
  imageUrl?: string;
  likes: number;
  commentsCount: number;
  timestamp: string;
  category: 'Tip' | 'Question' | 'Adoption' | 'Story';
}
