import React, { useState, useEffect } from 'react';
import { 
  Dog, Scissors, Store, Sparkles, User, MapPin, CreditCard, Check, ArrowRight, ArrowLeft, 
  Plus, Calendar as CalendarIcon, Clock, Trash, AlertTriangle, FileText, CheckCircle, RefreshCw, PhoneCall
} from 'lucide-react';
import { 
  Booking, Pet, ServiceType, ServicePackage, Provider 
} from '../types';
import { SERVICE_PACKAGES, INITIAL_PROVIDERS, TIME_SLOTS } from '../data/mockData';
import { 
  getPets, savePet, createBooking, getBookings, getProviderSlots, 
  getProviderCalendar, requestReschedule, requestCancellation, updateBookingStatus, getBookingDetails 
} from '../lib/db';

interface CustomerBookingProps {
  onStateUpdate: () => void;
  activeBookingId: string | null;
  setActiveBookingId: (id: string | null) => void;
}

export default function CustomerBooking({ onStateUpdate, activeBookingId, setActiveBookingId }: CustomerBookingProps) {
  // Database local states
  const [pets, setPets] = useState<Pet[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Step tracker (1 to 11)
  const [step, setStep] = useState<number>(1);

  // Booking details builder state
  const [selectedCategory, setSelectedCategory] = useState<ServiceType | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string>('');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedProviderId, setSelectedProviderId] = useState<string>('');
  const [noteType, setNoteType] = useState<'aggressive' | 'medical' | 'grooming_requirement' | 'feeding_instructions' | 'general'>('general');
  const [noteContent, setNoteContent] = useState<string>('');
  
  // Recurring Option
  const [recurringOption, setRecurringOption] = useState<'none' | 'daily' | 'weekly' | 'monthly'>('none');

  // Address Selector
  const [addressOption, setAddressOption] = useState<'saved' | 'new' | 'current'>('saved');
  const [customAddress, setCustomAddress] = useState<string>('');

  // Payment Selection
  const [paymentOption, setPaymentOption] = useState<'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking' | 'Wallet'>('Credit Card');
  const [cardName, setCardName] = useState<string>('');
  const [cardNumber, setCardNumber] = useState<string>('');
  const [cardExpiry, setCardExpiry] = useState<string>('');
  const [cardCvv, setCardCvv] = useState<string>('');
  const [upiId, setUpiId] = useState<string>('');

  // New Pet Modal Form
  const [showPetModal, setShowPetModal] = useState<boolean>(false);
  const [newPetName, setNewPetName] = useState<string>('');
  const [newPetType, setNewPetType] = useState<'dog' | 'cat' | 'bird' | 'other'>('dog');
  const [newPetBreed, setNewPetBreed] = useState<string>('');
  const [newPetAge, setNewPetAge] = useState<number>(2);
  const [newPetWeight, setNewPetWeight] = useState<number>(10);

  // Reschedule Trigger State
  const [rescheduleBookingId, setRescheduleBookingId] = useState<string | null>(null);
  const [reschedDate, setReschedDate] = useState<string>('');
  const [reschedTime, setReschedTime] = useState<string>('');
  const [reschedProviderId, setReschedProviderId] = useState<string>('');

  // Cancel Trigger State
  const [cancelBookingId, setCancelBookingId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');

  // Created Confirmation ID
  const [confirmedBookingId, setConfirmedBookingId] = useState<string>('');

  // Razorpay integration simulation states
  const [razorpayOpen, setRazorpayOpen] = useState<boolean>(false);
  const [razorpayStep, setRazorpayStep] = useState<'methods' | 'processing' | 'success'>('methods');
  const [razorpaySelectedMethod, setRazorpaySelectedMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [razorpayUpiVal, setRazorpayUpiVal] = useState<string>('');
  const [razorpayCardNo, setRazorpayCardNo] = useState<string>('');
  const [razorpayExpiryVal, setRazorpayExpiryVal] = useState<string>('');
  const [razorpayCvvVal, setRazorpayCvvVal] = useState<string>('');
  const [razorpayBank, setRazorpayBank] = useState<string>('HDFC Bank');
  const [razorpayPaymentId, setRazorpayPaymentId] = useState<string>('');

  // Refresh DB states
  const refreshLocalState = () => {
    setPets(getPets());
    setBookings(getBookings().sort((a,b) => b.createdAt.localeCompare(a.createdAt)));
  };

  useEffect(() => {
    refreshLocalState();
  }, [step]);

  const handleCreatePet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPetName.trim()) return;

    const newPet: Pet = {
      id: `pet-${Date.now()}`,
      name: newPetName,
      type: newPetType,
      breed: newPetBreed || 'Mixed',
      age: Number(newPetAge),
      weight: Number(newPetWeight)
    };

    savePet(newPet);
    setPets(getPets());
    setSelectedPetId(newPet.id);
    setShowPetModal(false);

    // Reset fields
    setNewPetName('');
    setNewPetBreed('');
    setNewPetAge(2);
    setNewPetWeight(10);
  };

  // Get active packages for chosen category
  const filteredPackages = SERVICE_PACKAGES.filter(
    pkg => pkg.serviceType === selectedCategory
  );

  const selectedPackage = SERVICE_PACKAGES.find(pkg => pkg.id === selectedPackageId);
  const selectedProvider = INITIAL_PROVIDERS.find(prov => prov.id === selectedProviderId);
  const finalPrice = selectedPackage 
    ? Math.round(selectedPackage.price * (selectedProvider?.priceFactor || 1.0)) 
    : 0;

  // Render Category Picker Option
  const serviceCategories: { name: ServiceType; desc: string; icon: any; color: string }[] = [
    { name: 'Grooming', desc: 'Stylish haircut & lavender spa baths', icon: Scissors, color: 'text-indigo-600 bg-indigo-50 border-indigo-100 hover:border-indigo-300' },
    { name: 'Boarding', desc: 'Secure cozy suites & webcam streams', icon: Store, color: 'text-emerald-600 bg-emerald-50 border-emerald-100 hover:border-emerald-300' },
    { name: 'Pet Sitting', desc: 'In-home daily play visits & medicine', icon: Sparkles, color: 'text-rose-600 bg-rose-50 border-rose-100 hover:border-rose-300' },
    { name: 'Dog Walking', desc: 'GPS logged walks, clean hydration', icon: Dog, color: 'text-amber-600 bg-amber-50 border-amber-100 hover:border-amber-300' },
    { name: 'Training', desc: 'Behavior rehab & manners coaching', icon: Check, color: 'text-cyan-600 bg-cyan-50 border-cyan-100 hover:border-cyan-300' },
    { name: 'Vet Consultation', desc: 'DVM dental diagnosis & tele-health', icon: FileText, color: 'text-teal-600 bg-teal-50 border-teal-100 hover:border-teal-300' }
  ];

  // Steps indicators config
  const STEPS_LABELS = [
    'Category', 'Pet Profile', 'Package', 'Date', 'Time Slot', 'Provider', 'Special Notes', 'Address', 'Summary', 'Payment', 'Confirmed'
  ];

  const handleNextStep = (categoryOverride?: ServiceType | null) => {
    // Basic verification per step before moving forward
    const categoryToUse = categoryOverride !== undefined ? categoryOverride : selectedCategory;
    if (step === 1 && !categoryToUse) {
      alert('Please select a service category.');
      return;
    }
    if (step === 2 && !selectedPetId) {
      alert('Please select your pet. Create one if needed!');
      return;
    }
    if (step === 3 && !selectedPackageId) {
      alert('Please choose a package option.');
      return;
    }
    if (step === 4 && !selectedDate) {
      alert('Please pick a calendar date.');
      return;
    }
    if (step === 5 && !selectedTime) {
      alert('Please choose a time slot.');
      return;
    }
    if (step === 6 && !selectedProviderId) {
      alert('Please choose a service provider.');
      return;
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  // Submit Final Booking & Pay via Razorpay
  const handleFinalCheckout = () => {
    if (!selectedCategory || !selectedPetId || !selectedPackageId || !selectedProviderId || !selectedDate || !selectedTime) {
      alert('Some booking values are missing. Please step back and verify.');
      return;
    }

    // Initialize Razorpay state based on layout fields
    setRazorpayUpiVal(upiId || 'user@paytm');
    setRazorpayCardNo(cardNumber || '4111 2222 3333 4444');
    setRazorpayExpiryVal(cardExpiry || '12/29');
    setRazorpayCvvVal(cardCvv || '888');
    setRazorpaySelectedMethod(paymentOption === 'UPI' ? 'upi' : (paymentOption === 'Net Banking' ? 'netbanking' : 'card'));
    setRazorpayStep('methods');
    setRazorpayOpen(true);
  };

  // Perform active payment processing imitation
  const handleRazorpayAuthorize = () => {
    setRazorpayStep('processing');
    
    setTimeout(() => {
      // Generate a mock Razorpay Payment Signature/ID
      const r_pay_id = `pay_${Math.random().toString(36).substring(2, 14).toUpperCase()}`;
      setRazorpayPaymentId(r_pay_id);
      
      const created = createBooking({
        petId: selectedPetId,
        serviceType: selectedCategory!,
        packageId: selectedPackageId,
        packageName: selectedPackage?.name || 'Standard Package',
        providerId: selectedProviderId,
        date: selectedDate,
        timeSlot: selectedTime,
        recurringOption: recurringOption,
        addressId: addressOption,
        customAddress: addressOption === 'new' ? customAddress : (addressOption === 'saved' ? 'Sunny Paws Villa, Apt 4B' : 'My Current GPS Coordinates'),
        price: finalPrice,
        durationMin: selectedPackage?.durationMin || 60,
        paymentMethod: `Razorpay (${razorpaySelectedMethod.toUpperCase()}) - ${r_pay_id}`,
        noteType,
        noteContent
      });

      // Transition to success screen of Razorpay
      setRazorpayStep('success');

      // Auto-step into confirmation step 11 after a delay
      setTimeout(() => {
        setConfirmedBookingId(created.id);
        setRazorpayOpen(false);
        setStep(11); // Step 11: Confirmation Screen
        onStateUpdate(); // trigger parent refresh
        
        // Clear wizard state except confirmed ID
        setSelectedCategory(null);
        setSelectedPetId('');
        setSelectedPackageId('');
        setSelectedDate('');
        setSelectedTime('');
        setSelectedProviderId('');
        setNoteContent('');
        setRecurringOption('none');
        setCustomAddress('');
      }, 1000);

    }, 2000);
  };

  // Handle Rescheduling Execution
  const handleRescheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleBookingId || !reschedDate || !reschedTime) {
      alert('Please enter completely the slot information.');
      return;
    }

    requestReschedule({
      bookingId: rescheduleBookingId,
      newDate: reschedDate,
      newTimeSlot: reschedTime,
      newProviderId: reschedProviderId || bookings.find(b => b.id === rescheduleBookingId)!.providerId,
      requestedBy: 'customer'
    });

    setRescheduleBookingId(null);
    setReschedDate('');
    setReschedTime('');
    refreshLocalState();
    onStateUpdate();
  };

  // Handle Cancellation Execution
  const handleCancellationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cancelBookingId || !cancelReason.trim()) {
      alert('Please state the breakdown cancellation reason.');
      return;
    }

    requestCancellation({
      bookingId: cancelBookingId,
      cancelledBy: 'customer',
      reason: cancelReason
    });

    setCancelBookingId(null);
    setCancelReason('');
    refreshLocalState();
    onStateUpdate();
  };

  // Setup sample date boundaries for Calendar Input
  const todayStr = new Date().toISOString().split('T')[0];
  const maxDateStr = new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0]; // 30 days window

  return (
    <div className="space-y-8" id="customer-booking-engine">
      {/* HEADER SECTION & HERO */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 transform translate-x-12 -translate-y-12">
          <Dog className="w-80 h-80" />
        </div>
        <div className="max-w-xl relative z-10">
          <span className="bg-indigo-500/30 text-indigo-200 text-xs uppercase tracking-wider font-semibold px-3 py-1 rounded-full border border-indigo-400/20">
            PAWRENT PORTAL
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-3">
            Centralized Booking Engine
          </h1>
          <p className="text-indigo-100 text-sm md:text-base mt-2 leading-relaxed">
            Conveniently book and coordinate top-rated groomers, boarding houses, training instructors, walkers, and veterinarians for your beloved pets.
          </p>
          <div className="flex gap-4 mt-6">
            <button 
              onClick={() => { 
                setSelectedCategory(null);
                setSelectedPetId('');
                setSelectedPackageId('');
                setSelectedDate('');
                setSelectedTime('');
                setSelectedProviderId('');
                setNoteType('general');
                setNoteContent('');
                setRecurringOption('none');
                setCustomAddress('');
                setStep(1);
                
                // Scroll smoothly to progress steps view
                const el = document.getElementById('customer-booking-steps-progress');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="px-5 py-2.5 bg-white text-indigo-900 font-semibold rounded-xl text-sm transition shadow-lg hover:bg-slate-100 hover:scale-[1.02]"
              id="cta-start-booking"
            >
              Configure New Booking
            </button>
            <a 
              href="#my-appointments"
              className="px-5 py-2.5 bg-indigo-600/50 hover:bg-indigo-600 text-white font-semibold rounded-xl text-sm border border-indigo-500/30 transition text-center"
            >
              My Appointments ({bookings.length})
            </a>
          </div>
        </div>
      </div>

      {/* STEP ENGINE WIZARD CONTAINER */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden">
        {/* PROGRESS INDICATOR */}
        <div id="customer-booking-steps-progress" className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex flex-nowrap overflow-x-auto gap-4 scrollbar-hide">
          {STEPS_LABELS.map((lbl, idx) => {
            const currentIdx = idx + 1;
            const isCompleted = currentIdx < step;
            const isActive = currentIdx === step;
            return (
              <div key={lbl} className="flex items-center space-x-2 shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold border transition-all ${
                  isCompleted ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' :
                  isActive ? 'bg-indigo-500 border-indigo-500 text-white ring-4 ring-indigo-100' :
                  'bg-white border-slate-200 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : currentIdx}
                </div>
                <span className={`text-xs font-medium ${isActive ? 'text-indigo-900 font-bold' : isCompleted ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {lbl}
                </span>
                {idx < STEPS_LABELS.length - 1 && <div className="h-0.5 w-4 bg-slate-200" />}
              </div>
            );
          })}
        </div>

        {/* STEP BODY */}
        <div className="p-8">

          {/* STEP 1: SELECT SERVICE CATEGORY */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto mb-4">
                <h3 className="text-xl font-bold text-slate-800">What service does your pet need today?</h3>
                <p className="text-slate-400 text-xs mt-1">Select one of our specialized high-care categories to initiate configuration.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {serviceCategories.map((cat) => {
                  const CatIcon = cat.icon;
                  return (
                    <button
                      key={cat.name}
                      id={`category-${cat.name.replace(' ', '-')}`}
                      onClick={() => {
                        setSelectedCategory(cat.name);
                        // reset downstream options to avoid stale configuration
                        setSelectedPackageId('');
                        setSelectedProviderId('');
                        handleNextStep(cat.name);
                      }}
                      className={`text-left p-6 rounded-2xl border-2 transition duration-200 cursor-pointer ${
                        selectedCategory === cat.name
                          ? 'border-indigo-600 bg-indigo-50/50 shadow-md ring-1 ring-indigo-500/20'
                          : 'border-slate-100 bg-white hover:bg-slate-50 hover:border-slate-200 hover:translate-y-[-2px]'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        selectedCategory === cat.name ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'
                      }`}>
                        <CatIcon className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold text-slate-800">{cat.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">{cat.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT PET */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Select Pet Profile</h3>
                  <p className="text-xs text-slate-400 mt-1">Which family member are we booking this service for?</p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPetModal(true)}
                  className="px-4 py-2 bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold rounded-lg flex items-center gap-2 hover:bg-indigo-100 transition"
                  id="btn-add-pet"
                >
                  <Plus className="w-4 h-4" /> Add New Pet Registered
                </button>
              </div>

              {/* PET MODAL */}
              {showPetModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                  <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
                    <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                      <Dog className="text-indigo-600" /> New Pet Registration
                    </h4>
                    <form onSubmit={handleCreatePet} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pet Name *</label>
                        <input
                          type="text"
                          required
                          value={newPetName}
                          onChange={e => setNewPetName(e.target.value)}
                          placeholder="e.g. Cleo"
                          className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pet Category</label>
                          <select
                            value={newPetType}
                            onChange={e => setNewPetType(e.target.value as any)}
                            className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                          >
                            <option value="dog">Dog</option>
                            <option value="cat">Cat</option>
                            <option value="bird">Bird</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Breed</label>
                          <input
                            type="text"
                            value={newPetBreed}
                            onChange={e => setNewPetBreed(e.target.value)}
                            placeholder="e.g. Golden Retriever"
                            className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Age (Years)</label>
                          <input
                            type="number"
                            min="0"
                            max="30"
                            value={newPetAge}
                            onChange={e => setNewPetAge(Number(e.target.value))}
                            className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Weight (kg)</label>
                          <input
                            type="number"
                            min="1"
                            max="120"
                            value={newPetWeight}
                            onChange={e => setNewPetWeight(Number(e.target.value))}
                            className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                          />
                        </div>
                      </div>
                      <div className="flex gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowPetModal(false)}
                          className="flex-1 py-2.5 bg-slate-100 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-200 transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
                        >
                          Register Pet
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* PETS DISPLAY SELECTION */}
              {pets.length === 0 ? (
                <div className="text-center p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <p className="text-sm text-slate-400 font-medium">No pet profile registered yet.</p>
                  <p className="text-xs text-slate-400 mt-1">Please add a pet using the button on top right to continue.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {pets.map(p => {
                    const isSelected = selectedPetId === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setSelectedPetId(p.id)}
                        className={`text-left p-5 rounded-2xl border-2 transition flex items-center gap-4 cursor-pointer ${
                          isSelected
                            ? 'border-indigo-600 bg-indigo-50/40 text-indigo-900 shadow-sm'
                            : 'border-slate-100 bg-white hover:bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                          p.type === 'dog' ? 'bg-amber-100 text-amber-900' : 'bg-sky-100 text-sky-900'
                        }`}>
                          {p.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-slate-800 text-sm">{p.name}</h4>
                          <p className="text-xs text-slate-500 capitalize">{p.breed} • {p.age} yr • {p.weight} kg</p>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* STEP 3: SELECT SERVICE PACKAGE */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Select Service Package for {selectedCategory}</h3>
                <p className="text-xs text-slate-400 mt-1">Choose the perfect tier fitting your service budget.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredPackages.map(pkg => {
                  const isSelected = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      onClick={() => setSelectedPackageId(pkg.id)}
                      className={`text-left p-6 rounded-2xl border-2 transition flex flex-col justify-between cursor-pointer relative ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/30'
                          : 'border-slate-100 bg-white hover:bg-slate-50 hover:border-slate-200 hover:scale-[1.01]'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute right-4 top-4 bg-indigo-600 text-white rounded-full p-0.5">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                      <div>
                        <span className="bg-indigo-100 text-indigo-800 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full font-bold">
                          {pkg.durationMin >= 1440 ? `${pkg.durationMin/1440} Day` : `${pkg.durationMin} Mins`}
                        </span>
                        <h4 className="font-extrabold text-slate-800 text-lg mt-2">{pkg.name}</h4>
                        <p className="text-xs text-slate-500 mt-2 leading-relaxed min-h-[40px]">{pkg.description}</p>
                        
                        <div className="border-t border-dashed border-slate-100 my-4" />
                        
                        <div className="space-y-1">
                          {pkg.features.map(f => (
                            <div key={f} className="flex items-center gap-2 text-xs text-slate-600">
                              <Check className="w-3.5 h-3.5 text-indigo-500" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-150 flex justify-between items-baseline">
                        <span className="text-xs text-slate-400 font-bold">Base Price</span>
                        <span className="text-2xl font-black text-slate-800">₹{pkg.price}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* RECURRING BOOKING OPTION (Requested for Dog Walking, Pet Sitting, Training) */}
              {(selectedCategory === 'Dog Walking' || selectedCategory === 'Pet Sitting' || selectedCategory === 'Training') && (
                <div className="mt-8 bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50 space-y-3">
                  <div className="flex items-center gap-2 text-indigo-900 font-bold">
                    <RefreshCw className="w-5 h-5 text-indigo-600 animate-spin-slow" />
                    <h4>Need this service regularly? (Recurring Schedule Option)</h4>
                  </div>
                  <p className="text-xs text-slate-600">
                    Pre-plan walks, sits, or training sessions automatically. You can choose to schedule this as a recurring order.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { value: 'none', label: 'One-Time Appointment' },
                      { value: 'daily', label: 'Daily Routine' },
                      { value: 'weekly', label: 'Weekly Habit' },
                      { value: 'monthly', label: 'Monthly Bundle' }
                    ].map(opt => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setRecurringOption(opt.value as any)}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg border transition ${
                          recurringOption === opt.value
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: SELECT DATE */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Select Booking Date</h3>
                <p className="text-xs text-slate-400 mt-1">Please select an available appointment day (Holidays & fully blocked hours marked off).</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">PICK DATE FROM CALENDAR</label>
                    <input
                      type="date"
                      min={todayStr}
                      max={maxDateStr}
                      value={selectedDate}
                      onChange={e => {
                        setSelectedDate(e.target.value);
                        setSelectedTime(''); // reset slot
                      }}
                      className="w-full text-sm border-2 border-slate-200 rounded-2xl p-4 focus:outline-indigo-500 focus:border-indigo-600 shadow-sm"
                    />
                  </div>
                  
                  {selectedDate && (
                    <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 text-xs text-indigo-900 flex flex-col gap-1">
                      <span className="font-bold">Chosen date string:</span>
                      <span className="font-mono text-indigo-700">{new Date(selectedDate).toDateString()}</span>
                    </div>
                  )}
                </div>

                <div className="bg-slate-50 p-6 rounded-2xl space-y-4 border border-slate-200">
                  <h4 className="text-sm font-bold text-slate-700">Calendar Restrictions Info:</h4>
                  <ul className="space-y-3 text-xs text-slate-600">
                    <li className="flex items-start gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500 mt-0.5 shrink-0" />
                      <span><strong>Blocked Dates:</strong> Dedicated staff seminars or heavy vacation seasons are blocked automatically inside system tables.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 mt-0.5 shrink-0" />
                      <span><strong>Provider Vacation check:</strong> Provider-specific calendar blocking is calculated once you lock down your provider on Step 6.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mt-0.5 shrink-0" />
                      <span><strong>24-Hour Reschedule window:</strong> Complete cancellation safety applies only if altered 24 hours prior.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: TIME SLOT */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Select Available Time Slot</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Dynamic availability checking: Slots prevent double-booking. Selected day: <strong className="text-indigo-600">{selectedDate}</strong>
                </p>
              </div>

              {/* DISPLAY DYNAMIC SLOTS */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Select Hour Slot</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {TIME_SLOTS.map(t => {
                    const isSelected = selectedTime === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`p-3.5 text-xs font-bold rounded-xl border text-center transition cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 inline mr-1.5 opacity-70" />
                        {t}
                      </button>
                    );
                  })}
                </div>
                
                <p className="text-[11px] text-slate-400 mt-4 italic">
                  Note: Auto Slot Locking is simulated during checkout! Safe reservation is guaranteed.
                </p>
              </div>
            </div>
          )}

          {/* STEP 6: SELECT PROVIDER */}
          {step === 6 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Select Service Provider</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Showing top certified caregivers on active duty matching: <strong className="text-indigo-600">{selectedCategory}</strong>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {INITIAL_PROVIDERS.filter(p => !selectedCategory || p.specialties.includes(selectedCategory)).map(prov => {
                  const isSelected = selectedProviderId === prov.id;
                  
                  // Check provider slots for selected day
                  const availableSlotsForThisProv = selectedDate ? getProviderSlots(prov.id, selectedDate) : [];
                  const isAvailableAtChosenTime = selectedTime ? availableSlotsForThisProv.includes(selectedTime) : true;

                  const packageBasePrice = selectedPackage?.price || 0;
                  const finalCalculatedPrice = Math.round(packageBasePrice * prov.priceFactor);

                  return (
                    <button
                      key={prov.id}
                      onClick={() => {
                        if (!isAvailableAtChosenTime) {
                          alert(`Sorry, ${prov.name} is not available on this day/time due to prior double-booking checks.`);
                          return;
                        }
                        setSelectedProviderId(prov.id);
                      }}
                      className={`text-left p-6 rounded-2xl border-2 transition relative flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-indigo-600 bg-indigo-50/30'
                          : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50/50'
                      } ${!isAvailableAtChosenTime ? 'opacity-50 grayscale cursor-not-allowed' : ''}`}
                    >
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl uppercase ${prov.photoUrl}`}>
                              {prov.name.split(' ').map(n=>n[0]).join('')}
                            </div>
                            <div>
                              <h4 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
                                {prov.name}
                                {!isAvailableAtChosenTime && (
                                  <span className="bg-rose-100 text-rose-800 text-[9px] px-2 py-0.5 rounded-full font-bold">
                                    Slot Taken
                                  </span>
                                )}
                              </h4>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="text-xs font-bold text-slate-700">{prov.rating}</span>
                                <span className="text-amber-500 text-xs">★</span>
                                <span className="text-slate-400 text-[10px]">({prov.reviewsCount} reviews)</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-xs text-slate-400 block font-bold">Total Quote</span>
                            <span className="text-xl font-black text-slate-800">₹{finalCalculatedPrice}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-500 mt-4 leading-relaxed italic">{prov.bio}</p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {prov.specialties.map(spec => (
                            <span key={spec} className="bg-slate-100 text-slate-600 text-[9px] px-2 py-0.5 rounded-full font-medium">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-100 mt-4 pt-4 flex justify-between text-xs text-slate-500">
                        <span>Exp: <strong>{prov.experienceYears} Years</strong></span>
                        <span>Distance: <strong>{prov.distanceKm} km away</strong></span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: ADD ADDITIONAL NOTES */}
          {step === 7 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Add Service Requirements & Special Notes</h3>
                <p className="text-xs text-slate-400 mt-1">Please flag behavior characteristics or food conditions for special handling.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Note Classification</label>
                  <div className="space-y-2">
                    {[
                      { value: 'general', label: 'General / Schedule Preference' },
                      { value: 'aggressive', label: 'Aggressive Characteristics / High Stress Alert' },
                      { value: 'medical', label: 'Medical Condition / Medicine Schedule' },
                      { value: 'grooming_requirement', label: 'Special Grooming Requirement' },
                      { value: 'feeding_instructions', label: 'Detailed Feeding Instructions' }
                    ].map(item => (
                      <label
                        key={item.value}
                        className={`flex items-center gap-3 p-3.5 border rounded-xl cursor-pointer text-xs font-semibold hover:bg-slate-50 transition ${
                          noteType === item.value 
                            ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900' 
                            : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name="noteType"
                          value={item.value}
                          checked={noteType === item.value}
                          onChange={() => setNoteType(item.value as any)}
                          className="text-indigo-600 accent-indigo-600 h-4 w-4"
                        />
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Notes Details & Context</label>
                    <textarea
                      rows={6}
                      value={noteContent}
                      onChange={e => setNoteContent(e.target.value)}
                      placeholder="e.g. Cleo has a slight scar behind her ear. Please do not trim that spot too closely. Only raw treat diet..."
                      className="w-full text-sm border-2 border-slate-200 rounded-2xl p-4 focus:outline-indigo-500 focus:border-indigo-600"
                    />
                  </div>

                  <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex gap-3 text-xs text-amber-800">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-bold">Aggressive Characteristics Alert:</strong> Keep in mind that highly anxious or aggressive pets may require special handler constraints (coordinators might alter assigned handler in rare safety occurrences).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: ADDRESS SELECTION */}
          {step === 8 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Address Selection</h3>
                <p className="text-xs text-slate-400 mt-1">Specify where should the service meet or drop off.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setAddressOption('saved')}
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-center justify-between cursor-pointer ${
                      addressOption === 'saved' ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900' : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin className="text-indigo-600" />
                      <div>
                        <h4 className="text-xs font-bold">Use Primary Saved Address</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Sunny Paws Villa, Apt 4B, Central Boulevard, Metropolis</p>
                      </div>
                    </div>
                    {addressOption === 'saved' && <CheckCircle className="w-5 h-5 text-indigo-600" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setAddressOption('current')}
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-center justify-between cursor-pointer ${
                      addressOption === 'current' ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900' : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="text-amber-600" />
                      <div>
                        <h4 className="text-xs font-bold">Use Current GPS Location</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Latitude: 40.7128° N, Longitude: 74.0060° W (Detected)</p>
                      </div>
                    </div>
                    {addressOption === 'current' && <CheckCircle className="w-5 h-5 text-indigo-600" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setAddressOption('new')}
                    className={`w-full text-left p-4 rounded-xl border-2 transition flex items-center justify-between cursor-pointer ${
                      addressOption === 'new' ? 'border-indigo-600 bg-indigo-50/20 text-indigo-900' : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Plus className="text-indigo-500" />
                      <div>
                        <h4 className="text-xs font-bold">Specify New Custom Address</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Manually input a direct service address map route</p>
                      </div>
                    </div>
                    {addressOption === 'new' && <CheckCircle className="w-5 h-5 text-indigo-600" />}
                  </button>
                </div>

                <div>
                  {addressOption === 'new' ? (
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-500">CUSTOM ADDRESS DESCRIPTION</label>
                      <textarea
                        rows={4}
                        value={customAddress}
                        onChange={e => setCustomAddress(e.target.value)}
                        placeholder="Please type specific house block, floor, or nearby landmark details..."
                        className="w-full text-xs border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                      />
                    </div>
                  ) : (
                    <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-200 text-center text-slate-500 space-y-2">
                      <MapPin className="w-8 h-8 mx-auto text-slate-400" />
                      <h4 className="text-xs font-bold">Address Lock Applied</h4>
                      <p className="text-[11px] text-slate-400">
                        Defaulting coordinates to optimized provider distance matching routes. No manual typing required.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 9: BOOKING SUMMARY */}
          {step === 9 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Booking Summary Breakdown</h3>
                <p className="text-xs text-slate-400 mt-1">Review the complete parameters before authorizing invoice payout.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* SUMMARY DETAILS */}
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2">Service Specs</h4>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block">Service Classification</span>
                      <strong className="text-slate-800">{selectedCategory}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Pet Family Member</span>
                      <strong className="text-slate-800">{pets.find(p=>p.id===selectedPetId)?.name || 'My Pet'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Assigned Provider</span>
                      <strong className="text-slate-800">{selectedProvider?.name}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Date & Time Slot</span>
                      <strong className="text-indigo-600 block">{selectedDate}</strong>
                      <strong className="text-indigo-600">{selectedTime}</strong>
                    </div>
                    {recurringOption !== 'none' && (
                      <div className="col-span-2 bg-indigo-50 text-indigo-700 p-2.5 rounded-lg flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        <span>Recurring cycle selected: <strong>Every {recurringOption}</strong></span>
                      </div>
                    )}
                  </div>

                  {noteContent && (
                    <div className="bg-amber-50 text-amber-900 text-xs p-3.5 rounded-lg border border-amber-100">
                      <span className="font-bold underline block mb-1">Customer Note: ({noteType})</span>
                      <p className="italic font-medium">{noteContent}</p>
                    </div>
                  )}

                  <div className="text-xs text-slate-500 flex items-center gap-2 bg-white p-3.5 rounded-xl border border-slate-100">
                    <MapPin className="w-4 h-4 text-indigo-600" />
                    <span>Location: {addressOption === 'saved' ? 'Sunny Paws Villa, Apt 4B' : addressOption === 'current' ? 'My Current GPS Coordinates' : customAddress}</span>
                  </div>
                </div>

                {/* INVOICE BILLING BREAKDOWN */}
                <div className="bg-white rounded-2xl p-6 border-2 border-slate-100 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2">Invoice Amount</h4>
                    
                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Package Base Fee ({selectedPackage?.name})</span>
                      <span>₹{selectedPackage?.price}</span>
                    </div>

                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Provider Coefficient adjustment ({selectedProvider?.name})</span>
                      <span>x{selectedProvider?.priceFactor}</span>
                    </div>

                    <div className="flex justify-between text-xs text-slate-600">
                      <span>Government Services Tax (10%)</span>
                      <span>+₹{Math.round((selectedPackage?.price || 0) * 0.1)}</span>
                    </div>

                    <div className="flex justify-between text-xs text-emerald-600 font-bold bg-emerald-50 p-2.5 rounded-lg">
                      <span>Membership Benefits (12% off applied)</span>
                      <span>-₹{Math.round((selectedPackage?.price || 0) * 0.12)}</span>
                    </div>

                    <div className="border-t border-dashed border-slate-200 my-4" />

                    <div className="flex justify-between items-baseline pt-2">
                      <span className="text-sm font-bold text-slate-800">Grand Total</span>
                      <span className="text-3xl font-black text-indigo-600">₹{finalPrice}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 text-center mt-6">
                    Authorized and secured under Pet Booking LLC platform policies. Reschedules free preceding 24 hours.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STEP 10: PAYMENT */}
          {step === 10 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Select Authorized Payout Method</h3>
                <p className="text-xs text-slate-400 mt-1">Total amount due: <strong className="text-indigo-600">₹{finalPrice}</strong></p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* PAY METHOD PICKER */}
                <div className="md:col-span-1 space-y-2.5">
                  {[
                    { value: 'Credit Card', label: 'Credit Card' },
                    { value: 'UPI', label: 'UPI Smart App' },
                    { value: 'Debit Card', label: 'Debit Card' },
                    { value: 'Net Banking', label: 'Net Banking' },
                    { value: 'Wallet', label: 'Wallet balance' }
                  ].map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setPaymentOption(opt.value as any)}
                      className={`w-full p-4 rounded-xl text-left text-xs font-semibold border-2 transition flex items-center justify-between cursor-pointer ${
                        paymentOption === opt.value
                          ? 'border-indigo-600 bg-indigo-50/25 text-indigo-900 font-bold'
                          : 'border-slate-100 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {paymentOption === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                    </button>
                  ))}
                </div>

                {/* METHOD FIELDS */}
                <div className="md:col-span-2 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  {paymentOption === 'Credit Card' || paymentOption === 'Debit Card' ? (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">{paymentOption} Details</h4>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1">CARDHOLDER NAME</label>
                        <input
                          type="text"
                          required
                          value={cardName}
                          onChange={e=>setCardName(e.target.value)}
                          placeholder="John Wick"
                          className="w-full text-xs border border-slate-200 rounded-lg p-3 bg-white focus:outline-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1">CARD NUMBER</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={e=>setCardNumber(e.target.value)}
                          placeholder="4111 2222 3333 4444"
                          className="w-full text-xs border border-slate-200 rounded-lg p-3 bg-white focus:outline-indigo-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-1">EXPIRY DATE</label>
                          <input
                            type="text"
                            required
                            value={cardExpiry}
                            onChange={e=>setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full text-xs border border-slate-200 rounded-lg p-3 bg-white focus:outline-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-1">CVV SECURE CODE</label>
                          <input
                            type="password"
                            required
                            value={cardCvv}
                            onChange={e=>setCardCvv(e.target.value)}
                            placeholder="***"
                            maxLength={4}
                            className="w-full text-xs border border-slate-200 rounded-lg p-3 bg-white focus:outline-indigo-500"
                          />
                        </div>
                      </div>
                    </div>
                  ) : paymentOption === 'UPI' ? (
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Google Pay / BHIM UPI</h4>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 mb-1">ENTER UPI ID VPA *</label>
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={e=>setUpiId(e.target.value)}
                          placeholder="cooper-golden@okhdfcbank"
                          className="w-full text-xs border border-slate-200 rounded-lg p-3 bg-white focus:outline-indigo-500"
                        />
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">
                        A real-time prompt verification request will be sent triggered into your mobile banking layout dashboard.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 text-center py-6 text-slate-500">
                      <Store className="w-10 h-10 mx-auto text-slate-400" />
                      <h4 className="text-xs font-bold">{paymentOption} Flow Active</h4>
                      <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                        Your app integrates direct checkout redirects. Please press "Verify & Secure Checkout" to complete the appointment booking.
                      </p>
                    </div>
                  )}

                  <div className="border-t border-slate-200 my-4 pt-4 flex items-center gap-2 text-xs text-indigo-700 font-medium">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Auto-locking this time slot to prevent double-bookings now.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 11: CONFIRMED */}
          {step === 11 && (
            <div className="text-center space-y-6 py-6 max-w-md mx-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Check className="w-8 h-8" />
              </div>
              <div>
                <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                  Success Confirmation Locked
                </span>
                <h3 className="text-2xl font-extrabold text-slate-800 mt-3">Booking Placed Successfully!</h3>
                <p className="text-slate-400 text-xs mt-1">Your assigned care specialist has been alerted and reservation is logged.</p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5 text-left border border-slate-200 space-y-3 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">BOOKING ID:</span>
                  <strong className="text-slate-800 font-extrabold">{confirmedBookingId}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">TIME REMINDER:</span>
                  <span className="text-slate-800 font-bold">Standard SMS & Push Sent</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">STATUS:</span>
                  <span className="bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold">Pending Approval</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(getBookingDetails(confirmedBookingId), null, 2)], {type: 'application/json'});
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement('a');
                    link.href = url;
                    link.download = `Invoice-${confirmedBookingId}.json`;
                    link.click();
                  }}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 hover:bg-slate-200 transition"
                >
                  Download Invoice JSON
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                  }}
                  className="flex-1 py-3 bg-indigo-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition"
                >
                  New Appointment
                </button>
              </div>
            </div>
          )}

        </div>

        {/* STEP FOOTER NAVIGATION */}
        {step < 11 && (
          <div className="px-8 py-5 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
            <button
              type="button"
              disabled={step === 1}
              onClick={handlePrevStep}
              className={`px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-1 hover:bg-slate-100 transition ${
                step === 1 ? 'opacity-30 cursor-not-allowed hidden' : ''
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Previous
            </button>
            
            <button
              type="button"
              onClick={step === 10 ? handleFinalCheckout : handleNextStep}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl flex items-center gap-1 shadow-md hover:scale-[1.01] transition"
            >
              {step === 10 ? 'Verify & Secure Checkout' : 'Continue'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* MY BOOKINGS HISTORY SECTOR */}
      <div className="mt-12 bg-white rounded-3xl border border-slate-100 shadow-sm p-8" id="my-appointments">
        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
          <div>
            <h3 className="text-xl font-bold text-slate-800">My Appointments</h3>
            <p className="text-xs text-slate-400 mt-1">Review active statuses, initiate reschedule requests, or cancel booking.</p>
          </div>
          <button 
            type="button" 
            onClick={refreshLocalState}
            className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition"
            title="Refresh list"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <CalendarIcon className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm text-slate-400 font-medium mt-2">Zero active transactions recorded today.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map(b => {
              const bDetails = getBookingDetails(b.id);
              const petObj = pets.find(p => p.id === b.petId);
              const provObj = INITIAL_PROVIDERS.find(p => p.id === b.providerId);
              const isSelected = activeBookingId === b.id;

              // Cancellation configurations
              const isUpcoming = b.status === 'Pending' || b.status === 'Confirmed' || b.status === 'Awaiting Provider Acceptance' || b.status === 'Rescheduled';

              return (
                <div 
                  key={b.id}
                  className={`border rounded-2xl overflow-hidden transition ${
                    isSelected ? 'border-indigo-500 shadow-sm' : 'border-slate-150 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="p-5 flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 text-indigo-700 rounded-xl flex items-center justify-center font-bold">
                        {b.serviceType.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                          {b.id} • {b.serviceType}
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                            b.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                            b.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                            b.status === 'Refunded' ? 'bg-rose-50 text-rose-700' :
                            b.status === 'Confirmed' ? 'bg-sky-100 text-sky-800' :
                            b.status === 'In Progress' ? 'bg-purple-100 text-purple-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {b.status}
                          </span>
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5">
                          Pet: <strong className="text-slate-600">{petObj?.name || 'Pet'}</strong> (breed: {petObj?.breed || 'Mixed'})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-xs text-slate-600">
                      <div>
                        <span className="text-slate-400 block">Caregiver</span>
                        <strong className="text-slate-700">{provObj?.name || 'Provider'}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Slot</span>
                        <strong className="text-slate-700">{b.date} • {b.timeSlot}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Paid Amount</span>
                        <strong className="text-slate-900 font-extrabold">₹{b.totalAmount}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveBookingId(isSelected ? null : b.id)}
                        className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-100 transition"
                      >
                        {isSelected ? 'Collapse Details' : 'Timeline Details'}
                      </button>

                      {isUpcoming && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setRescheduleBookingId(b.id);
                              setReschedProviderId(b.providerId);
                            }}
                            className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-lg hover:bg-indigo-100 transition"
                          >
                            Reschedule
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCancelBookingId(b.id);
                            }}
                            className="px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-bold rounded-lg hover:bg-rose-100 transition"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* TIMELINE EXPANSION DETAILS (Relational Data Table Visualization) */}
                  {isSelected && bDetails && (
                    <div className="bg-slate-50 border-t border-slate-150 p-6 space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Status history details */}
                        <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Booking Status Change History</h4>
                          <div className="space-y-2.5 max-h-[160px] overflow-y-auto">
                            {bDetails.history.map((hist, i) => (
                              <div key={hist.id} className="text-[11px] leading-tight flex gap-2">
                                <span className="text-slate-400 font-mono text-[9px] mt-0.5">{hist.timestamp.slice(11, 16)}</span>
                                <div>
                                  <strong className="text-slate-700">{hist.status}</strong> 
                                  <span className="text-[10px] text-slate-400 block">{hist.note || `Action by ${hist.updatedBy}`}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Payment relation */}
                        <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Financial logs relation</h4>
                          {bDetails.payments.map(p => (
                            <div key={p.id} className="space-y-2 text-xs">
                              <div className="flex justify-between">
                                <span className="text-slate-400">TXN ID:</span>
                                <span className="font-mono">{p.transactionId}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">PAY VIA:</span>
                                <span>{p.paymentMethod}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">STATUS:</span>
                                <span className="text-emerald-600 font-bold capitalize">{p.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Booking custom notes */}
                        <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm col-span-1 md:col-span-2 lg:col-span-1">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Booking Notes Table Object</h4>
                          {bDetails.notes.length === 0 ? (
                            <p className="text-slate-400 text-xs italic">No notes table data attached.</p>
                          ) : (
                            <div className="space-y-2">
                              {bDetails.notes.map(n => (
                                <div key={n.id} className="text-xs bg-amber-50/50 p-2.5 rounded border border-amber-100">
                                  <span className="font-bold text-[10px] text-amber-800 uppercase block">{n.noteType} requirement</span>
                                  <p className="text-slate-700 italic mt-0.5 font-medium">"{n.content}"</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* OVERLAY RESCHEDULE DIALOG */}
      {rescheduleBookingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <RefreshCw className="text-indigo-600" /> Reschedule Appointment
            </h4>
            <p className="text-xs text-slate-400">Modify date & time slots. The system automatically recalculates calendar availability.</p>
            <form onSubmit={handleRescheduleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Date *</label>
                <input
                  type="date"
                  required
                  min={todayStr}
                  max={maxDateStr}
                  value={reschedDate}
                  onChange={e => setReschedDate(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">New Time Slot Slot *</label>
                <select
                  required
                  value={reschedTime}
                  onChange={e => setReschedTime(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                >
                  <option value="">Select hour...</option>
                  {TIME_SLOTS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setRescheduleBookingId(null)}
                  className="flex-1 py-2.5 bg-slate-150 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-200 transition"
                >
                  Discard Close
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition"
                >
                  Apply Reschedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OVERLAY CANCELLATION DIALOG */}
      {cancelBookingId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 flex items-center gap-2 text-rose-700">
              <AlertTriangle className="text-rose-600" /> Confirm Cancellation
            </h4>
            <div className="bg-rose-50 text-rose-800 p-3.5 rounded-xl text-xs space-y-1">
              <span className="font-bold block">Refund Rules Applied:</span>
              <p>• Cancel at least 24h prior: <strong>100% Free Cancellation Refund</strong>.</p>
              <p>• Cancel inside 24h window: <strong>50% Partial Refund deduction</strong>.</p>
            </div>
            <form onSubmit={handleCancellationSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">State Cancellation Reason *</label>
                <textarea
                  required
                  rows={3}
                  value={cancelReason}
                  onChange={e => setCancelReason(e.target.value)}
                  placeholder="e.g. Schedule shift, emergency family trip..."
                  className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-indigo-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCancelBookingId(null)}
                  className="flex-1 py-2.5 bg-slate-150 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-200 transition"
                >
                  Dismiss Hold
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-rose-600 text-white rounded-xl text-xs font-semibold hover:bg-rose-700 transition"
                >
                  Decline & Cancel Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RAZORPAY SECURITY OVERLAY DIALOG */}
      {razorpayOpen && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            {/* Razorpay Brand Header Banner */}
            <div className="bg-[#0b1b3d] text-white p-5 flex items-center justify-between border-b border-indigo-950">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#3399ff] text-white flex items-center justify-center font-black text-lg shadow-sm">
                  R
                </div>
                <div>
                  <h4 className="font-black text-sm tracking-tight text-white flex items-center gap-1.5">
                    Razorpay <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[8px] px-1.5 py-0.5 rounded uppercase font-bold tracking-widest leading-none">Sandbox</span>
                  </h4>
                  <p className="text-[9px] text-slate-400 font-medium">Secured by 256-bit AES protection</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Amount Due</span>
                <strong className="text-base text-[#3399ff] font-extrabold">₹{finalPrice}</strong>
              </div>
            </div>

            {/* Simulated Live Razorpay Frame UI */}
            {razorpayStep === 'methods' && (
              <div className="p-5 space-y-4">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex justify-between items-center text-[10px] text-slate-500">
                  <span>Merchant: <strong>Paws & Claws Care Engine Inc</strong></span>
                  <span>Order: <strong>ord_ST{Date.now().toString().slice(-6)}</strong></span>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">Choose Payment Route</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'upi', label: 'UPI / QR', icon: '⚡' },
                      { id: 'card', label: 'Card details', icon: '💳' },
                      { id: 'netbanking', label: 'Netbanking', icon: '🏦' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRazorpaySelectedMethod(tab.id as any)}
                        className={`p-2.5 rounded-lg text-center border text-[11px] font-bold transition flex flex-col items-center justify-center gap-1 cursor-pointer ${
                          razorpaySelectedMethod === tab.id
                            ? 'border-[#3399ff] bg-[#3399ff]/5 text-[#3399ff]'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="text-sm">{tab.icon}</span>
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub Forms for chosen modes */}
                <div className="bg-slate-50/70 p-3.5 rounded-xl border border-slate-100 min-h-[90px]">
                  {razorpaySelectedMethod === 'upi' && (
                    <div className="space-y-2 text-xs">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase">UPI Address (VPA)</label>
                      <input
                        type="text"
                        value={razorpayUpiVal}
                        onChange={e => setRazorpayUpiVal(e.target.value)}
                        placeholder="yourname@upi"
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-[#3399ff]"
                      />
                      <p className="text-[9px] text-slate-400">Supported apps: BHIM UPI, GPay, Paytm, PhonePe</p>
                    </div>
                  )}

                  {razorpaySelectedMethod === 'card' && (
                    <div className="space-y-2.5 text-xs">
                      <div className="grid grid-cols-1">
                        <label className="block text-[9px] font-bold text-slate-400 uppercase mb-0.5">Card Number</label>
                        <input
                          type="text"
                          value={razorpayCardNo}
                          onChange={e => setRazorpayCardNo(e.target.value)}
                          placeholder="4111 2222 3333 4444"
                          className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-[#3399ff]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-0.5">Expiry</label>
                          <input
                            type="text"
                            value={razorpayExpiryVal}
                            onChange={e => setRazorpayExpiryVal(e.target.value)}
                            placeholder="12/29"
                            className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-[#3399ff]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase mb-0.5">CVV Code</label>
                          <input
                            type="password"
                            value={razorpayCvvVal}
                            onChange={e => setRazorpayCvvVal(e.target.value)}
                            placeholder="***"
                            maxLength={3}
                            className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-[#3399ff]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {razorpaySelectedMethod === 'netbanking' && (
                    <div className="space-y-2 text-xs">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase">Popular Indian Banks</label>
                      <select
                        value={razorpayBank}
                        onChange={e => setRazorpayBank(e.target.value)}
                        className="w-full text-xs bg-white border border-[#3399ff] rounded-lg p-2 focus:outline-[#3399ff] text-slate-700"
                      >
                        <option value="HDFC Bank">HDFC Bank (Highly Preferred)</option>
                        <option value="State Bank of India">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRazorpayOpen(false)}
                    className="flex-1 py-2.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-200/80 transition"
                  >
                    Cancel Payout
                  </button>
                  <button
                    type="button"
                    onClick={handleRazorpayAuthorize}
                    className="flex-1 py-2.5 bg-[#3399ff] hover:bg-[#2882db] text-white rounded-lg text-xs font-bold transition shadow-sm uppercase tracking-wide flex items-center justify-center gap-1"
                  >
                    Pay ₹{finalPrice} ⚡
                  </button>
                </div>
              </div>
            )}

            {razorpayStep === 'processing' && (
              <div className="p-8 text-center space-y-4">
                <div className="relative w-12 h-12 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-[#3399ff] animate-spin" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-800">Processing Razorpay Transaction...</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Interfacing with API card authorization tokens securely...</p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 max-w-[200px] mx-auto">
                  <span className="text-[8px] font-mono text-slate-400 block uppercase">SECURE PORTAL ID</span>
                  <span className="text-[9px] font-bold text-slate-600 font-mono tracking-wide">RAZORPAY_SANDBOX_V4</span>
                </div>
              </div>
            )}

            {razorpayStep === 'success' && (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl shadow-xs font-bold animate-bounce">
                  ✓
                </div>
                <div>
                  <h4 className="font-black text-sm text-emerald-800">Payment Captured Successfully!</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Generated reference ticket in local database ledger.</p>
                </div>
                <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-lg border border-emerald-100 font-mono text-[9px] max-w-[240px] mx-auto">
                  <strong>ID:</strong> {razorpayPaymentId || "pay_RPZ82u10a"}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
