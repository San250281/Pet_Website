/**
 * Database Table Types & Domain Interfaces
 */

export interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'other';
  breed: string;
  age: number;
  weight: number;
  photoUrl?: string;
}

export type ServiceType = 
  | 'Grooming' 
  | 'Boarding' 
  | 'Pet Sitting' 
  | 'Dog Walking' 
  | 'Training' 
  | 'Vet Consultation';

export interface ServicePackage {
  id: string;
  serviceType: ServiceType;
  name: string;
  description: string;
  price: number;
  durationMin: number;
  features: string[];
}

export interface Provider {
  id: string;
  name: string;
  specialties: ServiceType[];
  rating: number;
  reviewsCount: number;
  experienceYears: number;
  distanceKm: number;
  priceFactor: number; // multiplier for provider base fee
  photoUrl: string;
  bio: string;
}

// ----------------------------------------------------
// DATABASE TABLES REQUIRED (matching requested list)
// ----------------------------------------------------

export interface Booking {
  id: string;                  // booking_id
  petId: string;
  serviceType: ServiceType;
  packageId: string;
  providerId: string;
  date: string;                // YYYY-MM-DD
  timeSlot: string;            // HH:MM AM/PM
  recurringOption?: 'none' | 'daily' | 'weekly' | 'monthly';
  status: BookingStatus;
  addressId: string;           // saved, new, current
  customAddress?: string;
  totalAmount: number;
  createdAt: string;
}

export type BookingStatus =
  | 'Pending'
  | 'Awaiting Provider Acceptance'
  | 'Confirmed'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled'
  | 'Refunded'
  | 'Rescheduled';

export interface BookingService {
  id: string;
  bookingId: string;
  packageName: string;
  serviceType: ServiceType;
  price: number;
  durationMin: number;
}

export interface BookingSlot {
  id: string;
  providerId: string;
  date: string;                // YYYY-MM-DD
  time: string;                // HH:MM AM/PM
  isLocked: boolean;
  lockedUntil?: string;        // ISO format, for checkout slot auto locking
  bookingId?: string;          // associated booking once finalized
}

export interface ProviderAvailability {
  id: string;
  providerId: string;
  dayOfWeek: number;           // 0 = Sunday, 1 = Monday, etc.
  startTime: string;           // "09:00"
  endTime: string;             // "17:00"
  slotDurationMin: number;     // e.g. 60
}

export interface ProviderCalendar {
  id: string;
  providerId: string;
  date: string;                // YYYY-MM-DD
  isBlocked: boolean;
  isHoliday: boolean;
  notes?: string;
}

export interface BookingStatusHistory {
  id: string;
  bookingId: string;
  status: BookingStatus;
  updatedBy: 'customer' | 'provider' | 'admin' | 'system';
  timestamp: string;
  note?: string;
}

export interface BookingPayment {
  id: string;
  bookingId: string;
  paymentMethod: string; // E.g. UPI, Credit Card, Razorpay with Transaction ID
  amount: number;
  status: 'pending' | 'success' | 'failed' | 'refunded';
  transactionId: string;
  timestamp: string;
}

export interface BookingNote {
  id: string;
  bookingId: string;
  noteType: 'aggressive' | 'medical' | 'grooming_requirement' | 'feeding_instructions' | 'general';
  content: string;
}

export interface Reschedule {
  id: string;
  bookingId: string;
  oldDate: string;
  oldTimeSlot: string;
  oldProviderId: string;
  newDate: string;
  newTimeSlot: string;
  newProviderId: string;
  requestedBy: 'customer' | 'provider' | 'admin';
  status: 'pending' | 'accepted' | 'declined';
  timestamp: string;
}

export interface Cancellation {
  id: string;
  bookingId: string;
  cancelledBy: 'customer' | 'provider' | 'admin';
  reason: string;
  refundAmount: number;
  isFreeCancellation: boolean;
  timestamp: string;
}

// System Simulation Notification Log
export interface NotificationLog {
  id: string;
  bookingId: string;
  title: string;
  message: string;
  channel: 'SMS' | 'Email' | 'Push';
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface CommunityComment {
  id: string;
  userName: string;
  userEmail: string;
  content: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  petName: string;
  petType: 'dog' | 'cat' | 'bird' | 'other';
  petBreed: string;
  caption: string;
  photoUrl: string;
  ownerName: string;
  ownerEmail: string;
  likesCount: number;
  likedBy: string[]; // List of user emails who liked the post
  comments: CommunityComment[];
  createdAt: string;
}

export interface LocalMeetup {
  id: string;
  circleId: string;
  title: string;
  description: string;
  date: string;
  time: string;
  locationName: string;
  organizerName: string;
  organizerEmail: string;
  attendees: string[]; // List of user emails attending
  createdAt: string;
}

export interface LocationCircle {
  id: string;
  cityName: string;
  areaName: string;
  description: string;
  memberCount: number;
  members: string[]; // List of user emails who joined
}

