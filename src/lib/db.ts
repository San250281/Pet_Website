import { 
  Booking, 
  BookingService, 
  BookingSlot, 
  ProviderAvailability, 
  ProviderCalendar, 
  BookingStatusHistory, 
  BookingPayment, 
  BookingNote, 
  Reschedule, 
  Cancellation, 
  NotificationLog,
  Pet,
  BookingStatus,
  ServiceType,
  CommunityPost,
  CommunityComment,
  LocalMeetup,
  LocationCircle
} from '../types';
import { INITIAL_PETS, INITIAL_PROVIDERS, SERVICE_PACKAGES, TIME_SLOTS } from '../data/mockData';

// Storage keys
const KEYS = {
  PETS: 'pet_booking_pets',
  BOOKINGS: 'pet_booking_bookings',
  SERVICES: 'pet_booking_services',
  SLOTS: 'pet_booking_slots',
  AVAILABILITY: 'pet_booking_availability',
  CALENDAR: 'pet_booking_calendar',
  HISTORY: 'pet_booking_history',
  PAYMENTS: 'pet_booking_payments',
  NOTES: 'pet_booking_notes',
  RESCHEDULES: 'pet_booking_reschedules',
  CANCELLATIONS: 'pet_booking_cancellations',
  NOTIFICATIONS: 'pet_booking_notifications',
  COMMUNITY_POSTS: 'pet_booking_community_posts',
  LOCATION_CIRCLES: 'pet_booking_location_circles',
  LOCAL_MEETUPS: 'pet_booking_local_meetups'
};

// Initial database seeding
export function seedDatabase() {
  if (!localStorage.getItem(KEYS.PETS)) {
    localStorage.setItem(KEYS.PETS, JSON.stringify(INITIAL_PETS));
  }

  if (!localStorage.getItem(KEYS.COMMUNITY_POSTS)) {
    const initialPosts: CommunityPost[] = [
      {
        id: 'post-1',
        petName: 'Cooper',
        petType: 'dog',
        petBreed: 'Golden Retriever',
        caption: 'Had the best day ever at the park today! Did some agility training and chased a bunch of tennis balls. 🎾🐾 #HappyPup #GoldenLife',
        photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
        ownerName: 'Aditya',
        ownerEmail: 'aditya@example.com',
        likesCount: 12,
        likedBy: ['sarah@example.com', 'provider-1@example.com'],
        comments: [
          {
            id: 'comment-1-1',
            userName: 'Sarah Jenkins',
            userEmail: 'sarah@example.com',
            content: 'Cooper looks so happy! Let\'s plan a playdate soon! 🐶',
            createdAt: new Date(Date.now() - 86400000).toISOString()
          },
          {
            id: 'comment-1-2',
            userName: 'Marcus Vance',
            userEmail: 'provider-1@example.com',
            content: 'Great form! He looks super healthy and active.',
            createdAt: new Date(Date.now() - 43200000).toISOString()
          }
        ],
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'post-2',
        petName: 'Luna',
        petType: 'cat',
        petBreed: 'Ragdoll',
        caption: 'Just supervising the human\'s work as usual. Keeping a close eye on the bird feeder outside too! 👀🐱 #CatSuperviser #RagdollsOfInstagram',
        photoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
        ownerName: 'Sarah Jenkins',
        ownerEmail: 'sarah@example.com',
        likesCount: 8,
        likedBy: ['aditya@example.com'],
        comments: [
          {
            id: 'comment-2-1',
            userName: 'Aditya',
            userEmail: 'aditya@example.com',
            content: 'Classic supervisor cat. She has such gorgeous eyes!',
            createdAt: new Date(Date.now() - 12 * 3600000).toISOString()
          }
        ],
        createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
      },
      {
        id: 'post-3',
        petName: 'Rocky',
        petType: 'bird',
        petBreed: 'Macaw',
        caption: 'Singing my morning songs to wake up the whole house! 🦜✨ #TropicalVibes #MorningMelody',
        photoUrl: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&q=80&w=800',
        ownerName: 'Jessica Vance',
        ownerEmail: 'jessica@example.com',
        likesCount: 5,
        likedBy: [],
        comments: [],
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
      }
    ];
    localStorage.setItem(KEYS.COMMUNITY_POSTS, JSON.stringify(initialPosts));
  }

  if (!localStorage.getItem(KEYS.LOCATION_CIRCLES)) {
    const initialCircles: LocationCircle[] = [
      {
        id: 'circle-1',
        cityName: 'Bangalore',
        areaName: 'Cubbon Park Circle',
        description: 'Sunday morning dog walkies, breed meetups, and pet care tips in Bangalore.',
        memberCount: 28,
        members: ['aditya@example.com', 'jessica@example.com']
      },
      {
        id: 'circle-2',
        cityName: 'Mumbai',
        areaName: 'Bandra Marine Drive Circle',
        description: 'Coastal walks, flat-faced cats, and sunset beach meetups in Bandra & Juhu.',
        memberCount: 15,
        members: ['sarah@example.com']
      },
      {
        id: 'circle-3',
        cityName: 'San Francisco',
        areaName: 'Golden Gate Park Circle',
        description: 'Bay Area canine explorers, park hikers, and dog beach runners.',
        memberCount: 42,
        members: ['sarah@example.com', 'aditya@example.com']
      },
      {
        id: 'circle-4',
        cityName: 'Delhi',
        areaName: 'Lodi Garden Circle',
        description: 'Friendly morning walks, parrot clubs, and local pet tips in South Delhi.',
        memberCount: 19,
        members: []
      }
    ];
    localStorage.setItem(KEYS.LOCATION_CIRCLES, JSON.stringify(initialCircles));
  }

  if (!localStorage.getItem(KEYS.LOCAL_MEETUPS)) {
    const initialMeetups: LocalMeetup[] = [
      {
        id: 'meetup-1',
        circleId: 'circle-1',
        title: 'Sunday Morning Wagging Walk',
        description: 'Bring your dogs, cats, or birds (in carriers!) for our weekly walk around Cubbon Park. We will gather near the bandstand and take photos together!',
        date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days later
        time: '08:00 AM',
        locationName: 'Cubbon Park Bandstand, Bangalore',
        organizerName: 'Aditya',
        organizerEmail: 'aditya@example.com',
        attendees: ['aditya@example.com', 'jessica@example.com'],
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'meetup-2',
        circleId: 'circle-2',
        title: 'Sunset Cat-Parent Chillout',
        description: 'Let us meet up, share Persian & Ragdoll care experiences, and look at the beautiful sunset. Note: Cats are welcome but optional if they are shy!',
        date: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0], // 4 days later
        time: '05:30 PM',
        locationName: 'Carter Road Promenade, Bandra, Mumbai',
        organizerName: 'Sarah Jenkins',
        organizerEmail: 'sarah@example.com',
        attendees: ['sarah@example.com'],
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      },
      {
        id: 'meetup-3',
        circleId: 'circle-3',
        title: 'Golden Gate Playdate & Picnic',
        description: 'Chasing frisbees, sniffing flowers, and a cozy picnic. We will provide dog treats and healthy cat-nip bites!',
        date: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0], // Tomorrow
        time: '11:00 AM',
        locationName: 'Hellman Hollow, Golden Gate Park, SF',
        organizerName: 'Jessica Vance',
        organizerEmail: 'jessica@example.com',
        attendees: ['jessica@example.com', 'sarah@example.com'],
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
      }
    ];
    localStorage.setItem(KEYS.LOCAL_MEETUPS, JSON.stringify(initialMeetups));
  }

  if (!localStorage.getItem(KEYS.AVAILABILITY)) {
    // Standard provider schedule: Mon-Fri, 9 AM to 6 PM
    const availabilities: ProviderAvailability[] = [];
    INITIAL_PROVIDERS.forEach(prov => {
      // Monday to Friday (1 to 5)
      for (let day = 1; day <= 5; day++) {
        availabilities.push({
          id: `avail-${prov.id}-${day}`,
          providerId: prov.id,
          dayOfWeek: day,
          startTime: '09:00 AM',
          endTime: '05:00 PM',
          slotDurationMin: 60
        });
      }
    });
    localStorage.setItem(KEYS.AVAILABILITY, JSON.stringify(availabilities));
  }

  if (!localStorage.getItem(KEYS.CALENDAR)) {
    // Mock general holidays or blocked days
    const providerCalendar: ProviderCalendar[] = [
      {
        id: 'cal-holiday-1',
        providerId: 'prov-1',
        date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // Day after tomorrow (Holiday)
        isBlocked: true,
        isHoliday: true,
        notes: 'National Veterinarian Seminar'
      },
      {
        id: 'cal-block-2',
        providerId: 'prov-2',
        date: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0], // 4 days out (Blocked appointment)
        isBlocked: true,
        isHoliday: false,
        notes: 'Personal Family Leave'
      }
    ];
    localStorage.setItem(KEYS.CALENDAR, JSON.stringify(providerCalendar));
  }

  // Create initial empty templates for tables if they check null
  const keysToInit = [
    [KEYS.BOOKINGS, []],
    [KEYS.SERVICES, []],
    [KEYS.SLOTS, []],
    [KEYS.HISTORY, []],
    [KEYS.PAYMENTS, []],
    [KEYS.NOTES, []],
    [KEYS.RESCHEDULES, []],
    [KEYS.CANCELLATIONS, []],
    [KEYS.NOTIFICATIONS, []]
  ];

  keysToInit.forEach(([key, fallback]) => {
    if (!localStorage.getItem(key as string)) {
      localStorage.setItem(key as string, JSON.stringify(fallback));
    }
  });

  // Seed sample past bookings for dynamic demonstration
  const bookings = getItems<Booking>(KEYS.BOOKINGS);
  if (bookings.length === 0) {
    createSampleData();
  }
}

function createSampleData() {
  // Let's create two starting bookings: one complete in history and one pending verification
  const prevDate = new Date(Date.now() - 86400000 * 1).toISOString().split('T')[0];
  const upcomingDate = new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0];

  const sample1: Booking = {
    id: 'BK-1001',
    petId: 'pet-1',
    serviceType: 'Grooming',
    packageId: 'pkg-groom-2', // Premium
    providerId: 'prov-2', // Marcus
    date: prevDate,
    timeSlot: '11:00 AM',
    status: 'Completed',
    addressId: 'saved',
    customAddress: 'Sunny Paws Villa, Apt 4B',
    totalAmount: 75,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  };

  const sample2: Booking = {
    id: 'BK-1002',
    petId: 'pet-2',
    serviceType: 'Vet Consultation',
    packageId: 'pkg-vet-1', // General checkup
    providerId: 'prov-1', // Sarah Jenkins
    date: upcomingDate,
    timeSlot: '10:00 AM',
    status: 'Confirmed',
    addressId: 'current',
    totalAmount: 72, // $60 * 1.2 provider coefficient
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
  };

  saveItems(KEYS.BOOKINGS, [sample1, sample2]);

  // Insert items to parallel tables
  const services: BookingService[] = [
    { id: 's-1', bookingId: 'BK-1001', packageName: 'Premium Grooming', serviceType: 'Grooming', price: 75, durationMin: 90 },
    { id: 's-2', bookingId: 'BK-1002', packageName: 'General Wellness Wellness', serviceType: 'Vet Consultation', price: 72, durationMin: 45 }
  ];
  saveItems(KEYS.SERVICES, services);

  const slots: BookingSlot[] = [
    { id: 'slot-1', providerId: 'prov-2', date: prevDate, time: '11:00 AM', isLocked: true, bookingId: 'BK-1001' },
    { id: 'slot-2', providerId: 'prov-1', date: upcomingDate, time: '10:00 AM', isLocked: true, bookingId: 'BK-1002' }
  ];
  saveItems(KEYS.SLOTS, slots);

  const payments: BookingPayment[] = [
    { id: 'pay-1', bookingId: 'BK-1001', paymentMethod: 'Credit Card', amount: 75, status: 'success', transactionId: 'TXN-98231', timestamp: sample1.createdAt },
    { id: 'pay-2', bookingId: 'BK-1002', paymentMethod: 'UPI', amount: 72, status: 'success', transactionId: 'TXN-11239', timestamp: sample2.createdAt }
  ];
  saveItems(KEYS.PAYMENTS, payments);

  const history: BookingStatusHistory[] = [
    { id: 'h-1', bookingId: 'BK-1001', status: 'Pending', updatedBy: 'customer', timestamp: sample1.createdAt, note: 'Initial request' },
    { id: 'h-2', bookingId: 'BK-1001', status: 'Confirmed', updatedBy: 'provider', timestamp: sample1.createdAt, note: 'Accepted' },
    { id: 'h-3', bookingId: 'BK-1001', status: 'In Progress', updatedBy: 'provider', timestamp: prevDate + 'T11:00:00.000Z' },
    { id: 'h-4', bookingId: 'BK-1001', status: 'Completed', updatedBy: 'provider', timestamp: prevDate + 'T12:30:00.000Z' },

    { id: 'h-5', bookingId: 'BK-1002', status: 'Pending', updatedBy: 'customer', timestamp: sample2.createdAt, note: 'Triage request' },
    { id: 'h-6', bookingId: 'BK-1002', status: 'Confirmed', updatedBy: 'provider', timestamp: sample2.createdAt }
  ];
  saveItems(KEYS.HISTORY, history);

  const notes: BookingNote[] = [
    { id: 'n-1', bookingId: 'BK-1001', noteType: 'grooming_requirement', content: 'Prefers organic conditioner if possible.' },
    { id: 'n-2', bookingId: 'BK-1002', noteType: 'medical', content: 'Luna is allergic to beef protein treats.' }
  ];
  saveItems(KEYS.NOTES, notes);

  const notifications: NotificationLog[] = [
    {
      id: 'n-log-1',
      bookingId: 'BK-1001',
      title: 'Booking Completed 🎉',
      message: 'Great news! Coopers grooming appointment with Marcus Vance is complete!',
      channel: 'Push',
      timestamp: prevDate + 'T12:30:00.000Z',
      type: 'success'
    },
    {
      id: 'n-log-2',
      bookingId: 'BK-1002',
      title: 'Vet Consult Confirmed 🏥',
      message: 'Emily Jenkins has accepted your consultation for Luna on ' + upcomingDate + ' at 10:00 AM.',
      channel: 'SMS',
      timestamp: sample2.createdAt,
      type: 'info'
    }
  ];
  saveItems(KEYS.NOTIFICATIONS, notifications);
}

// Low-level helper storage managers
export function getItems<T>(key: string): T[] {
  const v = localStorage.getItem(key);
  return v ? JSON.parse(v) : [];
}

export function saveItems<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

// ----------------------------------------------------
// DB CORE API METHODS
// ----------------------------------------------------

// Pets
export function getPets(): Pet[] {
  return getItems<Pet>(KEYS.PETS);
}

export function savePet(pet: Pet): void {
  const pets = getPets();
  const idx = pets.findIndex(p => p.id === pet.id);
  if (idx > -1) {
    pets[idx] = pet;
  } else {
    pets.push(pet);
  }
  saveItems(KEYS.PETS, pets);
}

// Bookings
export function getBookings(): Booking[] {
  return getItems<Booking>(KEYS.BOOKINGS);
}

export function getBookingDetails(bookingId: string) {
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === bookingId);
  if (!booking) return null;

  const services = getItems<BookingService>(KEYS.SERVICES).filter(s => s.bookingId === bookingId);
  const slots = getItems<BookingSlot>(KEYS.SLOTS).filter(s => s.bookingId === bookingId);
  const history = getItems<BookingStatusHistory>(KEYS.HISTORY).filter(h => h.bookingId === bookingId);
  const payments = getItems<BookingPayment>(KEYS.PAYMENTS).filter(p => p.bookingId === bookingId);
  const notes = getItems<BookingNote>(KEYS.NOTES).filter(n => n.bookingId === bookingId);
  const reschedules = getItems<Reschedule>(KEYS.RESCHEDULES).filter(r => r.bookingId === bookingId);
  const cancellations = getItems<Cancellation>(KEYS.CANCELLATIONS).filter(c => c.bookingId === bookingId);

  return {
    booking,
    services,
    slots,
    history,
    payments,
    notes,
    reschedules,
    cancellations
  };
}

/**
 * Creates a fully populated booking in matching relational system
 */
export function createBooking(data: {
  petId: string;
  serviceType: ServiceType;
  packageId: string;
  packageName: string;
  providerId: string;
  date: string;
  timeSlot: string;
  recurringOption: 'none' | 'daily' | 'weekly' | 'monthly';
  addressId: string;
  customAddress?: string;
  price: number;
  durationMin: number;
  paymentMethod: string;
  noteType: BookingNote['noteType'];
  noteContent: string;
}): Booking {
  const bookings = getBookings();
  const nextIdNum = bookings.length + 1001;
  const bookingId = `BK-${nextIdNum}`;

  const storedAuto = typeof window !== 'undefined' ? window.localStorage.getItem(`auto_accept_${data.providerId}`) : null;
  const isAutoAccepted = storedAuto === 'true';
  const initialStatus = isAutoAccepted ? 'Confirmed' : 'Pending';

  const newBooking: Booking = {
    id: bookingId,
    petId: data.petId,
    serviceType: data.serviceType,
    packageId: data.packageId,
    providerId: data.providerId,
    date: data.date,
    timeSlot: data.timeSlot,
    recurringOption: data.recurringOption !== 'none' ? data.recurringOption : undefined,
    status: initialStatus,
    addressId: data.addressId,
    customAddress: data.customAddress,
    totalAmount: data.price,
    createdAt: new Date().toISOString()
  };

  // Add booking
  bookings.push(newBooking);
  saveItems(KEYS.BOOKINGS, bookings);

  // 1. services relation
  const services = getItems<BookingService>(KEYS.SERVICES);
  const newService: BookingService = {
    id: `bs-${Date.now()}`,
    bookingId,
    packageName: data.packageName,
    serviceType: data.serviceType,
    price: data.price,
    durationMin: data.durationMin
  };
  services.push(newService);
  saveItems(KEYS.SERVICES, services);

  // 2. booking_slots relation
  const slots = getItems<BookingSlot>(KEYS.SLOTS);
  const newSlot: BookingSlot = {
    id: `slot-${Date.now()}`,
    providerId: data.providerId,
    date: data.date,
    time: data.timeSlot,
    isLocked: true,
    bookingId
  };
  slots.push(newSlot);
  saveItems(KEYS.SLOTS, slots);

  // 3. booking_status_history
  logStatusHistory(bookingId, 'Pending', 'customer', 'Booking request initiated by pawrent.');
  if (isAutoAccepted) {
    logStatusHistory(bookingId, 'Confirmed', 'provider', 'System auto-approved booking based on caregiver preset rules.');
  }

  // 4. booking_payments
  const payments = getItems<BookingPayment>(KEYS.PAYMENTS);
  const newPayment: BookingPayment = {
    id: `pay-${Date.now()}`,
    bookingId,
    paymentMethod: data.paymentMethod,
    amount: data.price,
    status: 'success', // immediate mock approval
    transactionId: `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
    timestamp: new Date().toISOString()
  };
  payments.push(newPayment);
  saveItems(KEYS.PAYMENTS, payments);

  // 5. booking_notes
  if (data.noteContent.trim()) {
    const notes = getItems<BookingNote>(KEYS.NOTES);
    const newNote: BookingNote = {
      id: `note-${Date.now()}`,
      bookingId,
      noteType: data.noteType,
      content: data.noteContent
    };
    notes.push(newNote);
    saveItems(KEYS.NOTES, notes);
  }

  // 6. trigger simulated notifications
  if (isAutoAccepted) {
    createNotification(
      bookingId,
      'Booking Confirmed ⚡',
      `Booking ${bookingId} for ${data.serviceType} has been instantly auto-confirmed by the caregiver setting!`,
      'success'
    );
  } else {
    createNotification(
      bookingId,
      'Booking Created 📝',
      `Booking ${bookingId} for standard ${data.serviceType} (${data.packageName}) has been sent to provider.`,
      'success'
    );
  }

  return newBooking;
}

// Update Booking Status Workflow
export function updateBookingStatus(
  bookingId: string, 
  status: BookingStatus, 
  executor: 'customer' | 'provider' | 'admin' | 'system', 
  noteText?: string
): void {
  const bookings = getBookings();
  const idx = bookings.findIndex(b => b.id === bookingId);
  if (idx > -1) {
    const oldStatus = bookings[idx].status;
    bookings[idx].status = status;
    saveItems(KEYS.BOOKINGS, bookings);

    // Save history
    logStatusHistory(bookingId, status, executor, noteText || `Status transitioned from ${oldStatus} to ${status}`);

    // Clean up slots if cancelled/refunded
    if (status === 'Cancelled' || status === 'Refunded') {
      const slots = getItems<BookingSlot>(KEYS.SLOTS);
      const cleaned = slots.map(sl => {
        if (sl.bookingId === bookingId) {
          return { ...sl, isLocked: false, bookingId: undefined };
        }
        return sl;
      });
      saveItems(KEYS.SLOTS, cleaned);
    }

    // Trigger proper simulated channels
    let title = '';
    let msg = '';
    let notifType: NotificationLog['type'] = 'info';

    switch (status) {
      case 'Confirmed':
        title = 'Booking Confirmed ✅';
        msg = `Your pet appointment (${bookingId}) has been confirmed by the provider. See you soon!`;
        notifType = 'success';
        break;
      case 'In Progress':
        title = 'Service Started 🏃‍♂️';
        msg = `The provider has arrived and your service (${bookingId}) is officially underway!`;
        notifType = 'info';
        break;
      case 'Completed':
        title = 'Service Completed 🌟';
        msg = `Your pet appointment is finished! Payment of $${bookings[idx].totalAmount} processed. Please leave a star review.`;
        notifType = 'success';
        break;
      case 'Cancelled':
        title = 'Booking Cancelled 🛑';
        msg = `Appointment ${bookingId} was successfully cancelled. Refund calculations updated.`;
        notifType = 'warning';
        break;
      case 'Refunded':
        title = 'Refund Processed 💸';
        msg = `Refund completed for ${bookingId}. The amount has been credited to original payment instrument.`;
        notifType = 'warning';
        break;
      case 'Rescheduled':
        title = 'Booking Rescheduled 🗓️';
        msg = `Appointment ${bookingId} scheduling has been updated to new slot. Check details.`;
        notifType = 'info';
        break;
      default:
        title = `Status Updated`;
        msg = `Booking ${bookingId} has been updated to ${status}.`;
    }

    createNotification(bookingId, title, msg, notifType);
  }
}

// Provider Slot Logic Verification
export function getProviderSlots(providerId: string, date: string): string[] {
  // Return which hours are explicitly taken vs blocked on provider calendar
  const slots = getItems<BookingSlot>(KEYS.SLOTS);
  const blockedDates = getItems<ProviderCalendar>(KEYS.CALENDAR);

  // Check if holiday or blocked
  const isDateBlocked = blockedDates.some(c => c.providerId === providerId && c.date === date && c.isBlocked);
  if (isDateBlocked) return []; // zero slots available

  // Find taken times for provider on that specific date
  const takenTimes = slots
    .filter(sl => sl.providerId === providerId && sl.date === date && sl.isLocked)
    .map(sl => sl.time);

  // Filter available slots
  return TIME_SLOTS.filter(time => !takenTimes.includes(time));
}

// Calendar Blocks
export function getProviderCalendar(providerId: string): ProviderCalendar[] {
  return getItems<ProviderCalendar>(KEYS.CALENDAR).filter(c => c.providerId === providerId);
}

export function saveProviderCalendarBlock(block: ProviderCalendar): void {
  const calendar = getItems<ProviderCalendar>(KEYS.CALENDAR);
  calendar.push(block);
  saveItems(KEYS.CALENDAR, calendar);

  // Trigger notice
  createNotification(
    'SYSTEM',
    'Calendar Configured 🗓️',
    `Provider calendar modified on ${block.date}: ${block.isHoliday ? 'Holiday Set' : 'Custom Blocked Day'}.`,
    'warning'
  );
}

export function deleteProviderCalendarBlock(blockId: string): void {
  const calendar = getItems<ProviderCalendar>(KEYS.CALENDAR);
  const updated = calendar.filter(c => c.id !== blockId);
  saveItems(KEYS.CALENDAR, updated);
}

// Rescheduling Feature
export function requestReschedule(data: {
  bookingId: string;
  newDate: string;
  newTimeSlot: string;
  newProviderId: string;
  requestedBy: 'customer' | 'provider' | 'admin';
}): void {
  const reschedules = getItems<Reschedule>(KEYS.RESCHEDULES);
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === data.bookingId);
  if (!booking) return;

  const newResched: Reschedule = {
    id: `res-${Date.now()}`,
    bookingId: data.bookingId,
    oldDate: booking.date,
    oldTimeSlot: booking.timeSlot,
    oldProviderId: booking.providerId,
    newDate: data.newDate,
    newTimeSlot: data.newTimeSlot,
    newProviderId: data.newProviderId,
    requestedBy: data.requestedBy,
    status: 'pending',
    timestamp: new Date().toISOString()
  };

  reschedules.push(newResched);
  saveItems(KEYS.RESCHEDULES, reschedules);

  // Perform instant update or mark status depending on role (let's automatically apply for simplified, beautiful experience, but logs it properly)
  const slots = getItems<BookingSlot>(KEYS.SLOTS);
  
  // 1. release old slot
  const cleanedSlots = slots.map(s => {
    if (s.bookingId === data.bookingId) {
      return { ...s, isLocked: false, bookingId: undefined };
    }
    return s;
  });

  // 2. lock new slot
  const updatedSlots = [
    ...cleanedSlots,
    {
      id: `slot-${Date.now()}`,
      providerId: data.newProviderId,
      date: data.newDate,
      time: data.newTimeSlot,
      isLocked: true,
      bookingId: data.bookingId
    }
  ];
  saveItems(KEYS.SLOTS, updatedSlots);

  // 3. update booking
  booking.date = data.newDate;
  booking.timeSlot = data.newTimeSlot;
  booking.providerId = data.newProviderId;
  booking.status = 'Rescheduled';
  saveItems(KEYS.BOOKINGS, bookings);

  // 4. log history
  logStatusHistory(
    data.bookingId, 
    'Rescheduled', 
    data.requestedBy, 
    `Rescheduled from [${newResched.oldDate} ${newResched.oldTimeSlot}] to [${data.newDate} ${data.newTimeSlot}]`
  );

  createNotification(
    data.bookingId,
    'Reschedule Complete! 🗓️',
    `Appointment ${data.bookingId} successfully moved to ${data.newDate} at ${data.newTimeSlot}.`,
    'info'
  );
}

// Cancellation Feature
export function requestCancellation(data: {
  bookingId: string;
  cancelledBy: 'customer' | 'provider' | 'admin';
  reason: string;
}): void {
  const cancellations = getItems<Cancellation>(KEYS.CANCELLATIONS);
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === data.bookingId);
  if (!booking) return;

  // Configuration check: Free cancellation if booking is > 24 hours out
  const bookingTime = new Date(`${booking.date}T10:00:00`).getTime(); // approximate slot check
  const now = Date.now();
  const diffHours = (bookingTime - now) / (1000 * 60 * 60);

  const isFreeCancellation = diffHours > 24 || data.cancelledBy === 'admin';
  // Partial refund: if inside 24h, refund is 50%, otherwise 100%
  const refundAmount = isFreeCancellation ? booking.totalAmount : booking.totalAmount * 0.5;

  const newCancel: Cancellation = {
    id: `can-${Date.now()}`,
    bookingId: data.bookingId,
    cancelledBy: data.cancelledBy,
    reason: data.reason,
    refundAmount,
    isFreeCancellation,
    timestamp: new Date().toISOString()
  };

  cancellations.push(newCancel);
  saveItems(KEYS.CANCELLATIONS, cancellations);

  // Update Booking Status to either Cancelled (if no refund needed) or Refunded (if partial/full refunded)
  const finalStatus: BookingStatus = refundAmount > 0 ? 'Refunded' : 'Cancelled';
  updateBookingStatus(
    data.bookingId,
    finalStatus,
    data.cancelledBy,
    `Cancelled by ${data.cancelledBy}. Reason: ${data.reason}. Refund of $${refundAmount} processed.`
  );

  // Update payments relation to marked as refunded
  const payments = getItems<BookingPayment>(KEYS.PAYMENTS);
  const updatedPayments = payments.map(p => {
    if (p.bookingId === data.bookingId) {
      return { ...p, status: refundAmount >= booking.totalAmount ? 'refunded' as const : 'success' as const };
    }
    return p;
  });
  saveItems(KEYS.PAYMENTS, updatedPayments);
}

// Notifications Getter
export function getNotifications(): NotificationLog[] {
  return getItems<NotificationLog>(KEYS.NOTIFICATIONS).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export function createNotification(
  bookingId: string, 
  title: string, 
  message: string, 
  type: NotificationLog['type'] = 'info'
): void {
  const notifs = getItems<NotificationLog>(KEYS.NOTIFICATIONS);
  const channels: NotificationLog['channel'][] = ['SMS', 'Email', 'Push'];
  
  // We double store for representation across channels requested in instruction!
  channels.forEach(ch => {
    notifs.push({
      id: `not-${Date.now()}-${ch}-${Math.random()}`,
      bookingId,
      title,
      message,
      channel: ch,
      timestamp: new Date().toISOString(),
      type
    });
  });

  saveItems(KEYS.NOTIFICATIONS, notifs);
}

export function clearNotifications(): void {
  saveItems(KEYS.NOTIFICATIONS, []);
}

// Helpers status log
function logStatusHistory(
  bookingId: string, 
  status: BookingStatus, 
  updatedBy: BookingStatusHistory['updatedBy'], 
  note?: string
) {
  const history = getItems<BookingStatusHistory>(KEYS.HISTORY);
  history.push({
    id: `hist-${Date.now()}-${Math.random()}`,
    bookingId,
    status,
    updatedBy,
    timestamp: new Date().toISOString(),
    note
  });
  saveItems(KEYS.HISTORY, history);
}

// COMMUNITY BOARD HELPER FUNCTIONS
export function getCommunityPosts(): CommunityPost[] {
  return getItems<CommunityPost>(KEYS.COMMUNITY_POSTS);
}

export function saveCommunityPost(post: CommunityPost): void {
  const posts = getCommunityPosts();
  posts.unshift(post); // Add new posts to the top
  saveItems(KEYS.COMMUNITY_POSTS, posts);
}

export function likeCommunityPost(postId: string, userEmail: string): CommunityPost[] {
  const posts = getCommunityPosts();
  const index = posts.findIndex(p => p.id === postId);
  if (index !== -1) {
    const post = posts[index];
    const likedIndex = post.likedBy.indexOf(userEmail);
    if (likedIndex === -1) {
      post.likedBy.push(userEmail);
      post.likesCount += 1;
    } else {
      post.likedBy.splice(likedIndex, 1);
      post.likesCount -= 1;
    }
    posts[index] = post;
    saveItems(KEYS.COMMUNITY_POSTS, posts);
  }
  return posts;
}

export function addCommunityComment(postId: string, comment: CommunityComment): CommunityPost[] {
  const posts = getCommunityPosts();
  const index = posts.findIndex(p => p.id === postId);
  if (index !== -1) {
    posts[index].comments.push(comment);
    saveItems(KEYS.COMMUNITY_POSTS, posts);
  }
  return posts;
}

// LOCATION COMMUNITIES & MEETUPS HELPERS
export function getLocationCircles(): LocationCircle[] {
  return getItems<LocationCircle>(KEYS.LOCATION_CIRCLES);
}

export function joinLocationCircle(circleId: string, userEmail: string): LocationCircle[] {
  const circles = getLocationCircles();
  const index = circles.findIndex(c => c.id === circleId);
  if (index !== -1) {
    const circle = circles[index];
    const memberIndex = circle.members.indexOf(userEmail);
    if (memberIndex === -1) {
      circle.members.push(userEmail);
      circle.memberCount += 1;
    } else {
      circle.members.splice(memberIndex, 1);
      circle.memberCount -= 1;
    }
    circles[index] = circle;
    saveItems(KEYS.LOCATION_CIRCLES, circles);
  }
  return circles;
}

export function createLocationCircle(circle: LocationCircle): LocationCircle[] {
  const circles = getLocationCircles();
  circles.push(circle);
  saveItems(KEYS.LOCATION_CIRCLES, circles);
  return circles;
}

export function getLocalMeetups(): LocalMeetup[] {
  return getItems<LocalMeetup>(KEYS.LOCAL_MEETUPS);
}

export function createLocalMeetup(meetup: LocalMeetup): LocalMeetup[] {
  const meetups = getLocalMeetups();
  meetups.unshift(meetup);
  saveItems(KEYS.LOCAL_MEETUPS, meetups);
  return meetups;
}

export function toggleMeetupAttendance(meetupId: string, userEmail: string): LocalMeetup[] {
  const meetups = getLocalMeetups();
  const index = meetups.findIndex(m => m.id === meetupId);
  if (index !== -1) {
    const meetup = meetups[index];
    const attendeeIndex = meetup.attendees.indexOf(userEmail);
    if (attendeeIndex === -1) {
      meetup.attendees.push(userEmail);
    } else {
      meetup.attendees.splice(attendeeIndex, 1);
    }
    meetups[index] = meetup;
    saveItems(KEYS.LOCAL_MEETUPS, meetups);
  }
  return meetups;
}


