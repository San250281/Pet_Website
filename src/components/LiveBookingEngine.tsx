import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Check, 
  Dog, 
  Calendar, 
  Clock, 
  MapPin, 
  CreditCard, 
  Tag, 
  ShieldCheck, 
  Sparkles, 
  UserCheck, 
  CheckCircle2, 
  ArrowRight, 
  AlertCircle,
  Copy,
  Download,
  Share2
} from 'lucide-react';
import { PET_SERVICES, MOCK_PROVIDERS, SAMPLE_PET_RECORDS, VALID_COUPONS } from '../data/mockData';
import { BookingData, PetSpecies } from '../types';

interface LiveBookingEngineProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
  selectedCity: string;
}

export const LiveBookingEngine: React.FC<LiveBookingEngineProps> = ({
  isOpen,
  onClose,
  preselectedServiceId = 'grooming',
  selectedCity,
}) => {
  const [step, setStep] = useState(1);
  const [selectedPet, setSelectedPet] = useState<string>(SAMPLE_PET_RECORDS[0].name);
  const [customPetName, setCustomPetName] = useState('');
  const [petSpecies, setPetSpecies] = useState<PetSpecies>('Dog');
  
  const [serviceId, setServiceId] = useState(preselectedServiceId);
  const [packageType, setPackageType] = useState<'Essential' | 'Premium' | 'Deluxe Luxury'>('Premium');
  const [selectedProviderId, setSelectedProviderId] = useState<string>(MOCK_PROVIDERS[0].id);
  
  const [date, setDate] = useState('2026-07-30');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [notes, setNotes] = useState('Please handle with extra care around paws. Milo is very friendly!');
  const [address, setAddress] = useState('Flat 402, Oakwood Heights, Indiranagar, Bengaluru');
  const [phone, setPhone] = useState('9876543210');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking' | 'CashAfterService'>('UPI');
  
  const [couponInput, setCouponInput] = useState('PETLYNK100');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountInr: number } | null>({ code: 'PETLYNK100', discountInr: 100 });
  const [couponError, setCouponError] = useState('');

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingRefId, setBookingRefId] = useState('');

  if (!isOpen) return null;

  const currentServiceObj = PET_SERVICES.find(s => s.id === serviceId) || PET_SERVICES[0];
  const currentProviderObj = MOCK_PROVIDERS.find(p => p.id === selectedProviderId) || MOCK_PROVIDERS[0];

  // Base pricing logic
  const basePrice = packageType === 'Essential' ? 699 : packageType === 'Premium' ? 1299 : 2199;
  const discount = appliedCoupon ? appliedCoupon.discountInr : 0;
  const platformFee = 49;
  const totalAmount = Math.max(0, basePrice + platformFee - discount);

  const handleApplyCoupon = () => {
    setCouponError('');
    const cleanCode = couponInput.trim().toUpperCase();
    const found = VALID_COUPONS.find(c => c.code === cleanCode);
    if (found) {
      const disc = found.discountInr || 150;
      setAppliedCoupon({ code: found.code, discountInr: disc });
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    } else {
      setCouponError('Invalid coupon code. Try PETLYNK100 or FIRSTPET');
    }
  };

  const handleCompletePayment = () => {
    const randomRef = 'PLYNK-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRefId(randomRef);
    setBookingConfirmed(true);

    // Launch celebratory confetti burst!
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 dark:border-gray-800 my-auto max-h-[95vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {!bookingConfirmed ? (
          <div>
            {/* Header & Step Bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#FF6B35] bg-orange-50 dark:bg-orange-950/40 px-3 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Interactive Booking Engine
                </span>
                <span className="text-xs font-semibold text-gray-400">
                  Step {step} of 4
                </span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
                {step === 1 && '1. Select Pet & Service'}
                {step === 2 && '2. Choose Package & Date'}
                {step === 3 && '3. Select Verified Provider'}
                {step === 4 && '4. Review & Secure Payment'}
              </h2>
              {/* Progress Line */}
              <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#FF6B35] to-[#3BB273] h-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* STEP 1: PET & SERVICE SELECTION */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                    Who is this booking for?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SAMPLE_PET_RECORDS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedPet(p.name)}
                        className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                          selectedPet === p.name
                            ? 'border-[#FF6B35] bg-orange-50/60 dark:bg-orange-950/30 text-[#FF6B35] font-bold shadow-xs'
                            : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                      >
                        <img src={p.photo} alt={p.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                        <div className="text-left overflow-hidden">
                          <div className="text-xs font-bold truncate">{p.name}</div>
                          <div className="text-[10px] text-gray-500 truncate">{p.breed}</div>
                        </div>
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setSelectedPet('New Pet')}
                      className={`p-3 rounded-2xl border border-dashed flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                        selectedPet === 'New Pet'
                          ? 'border-[#FF6B35] bg-orange-50/60 text-[#FF6B35]'
                          : 'border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      <span>+ Add Custom Pet</span>
                    </button>
                  </div>

                  {selectedPet === 'New Pet' && (
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        placeholder="Pet Name (e.g. Bruno)"
                        value={customPetName}
                        onChange={(e) => setCustomPetName(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:outline-hidden"
                      />
                      <select
                        value={petSpecies}
                        onChange={(e) => setPetSpecies(e.target.value as PetSpecies)}
                        className="px-3 py-2 text-xs border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 focus:outline-hidden"
                      >
                        <option value="Dog">Dog</option>
                        <option value="Cat">Cat</option>
                        <option value="Bird">Bird</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                    Select Pet Vertical Service
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
                    {PET_SERVICES.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setServiceId(s.id)}
                        className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                          serviceId === s.id
                            ? 'border-[#FF6B35] bg-[#FF6B35]/10 text-[#FF6B35] font-bold shadow-xs'
                            : 'border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                        }`}
                      >
                        <span className="text-xl">{s.icon}</span>
                        <div className="overflow-hidden">
                          <div className="text-xs font-bold truncate">{s.title}</div>
                          <div className="text-[10px] text-[#3BB273] font-semibold">{s.priceRange}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: PACKAGE & SCHEDULE */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                    Select Care Tier Package
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { name: 'Essential', price: '₹699', desc: 'Core Bath & Hygiene Care' },
                      { name: 'Premium', price: '₹1,299', desc: 'Full Spa + Organic Conditioning' },
                      { name: 'Deluxe Luxury', price: '₹2,199', desc: 'VIP Spa + Tick Guard + Free Paw Balm' },
                    ].map((pkg) => (
                      <button
                        key={pkg.name}
                        type="button"
                        onClick={() => setPackageType(pkg.name as any)}
                        className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                          packageType === pkg.name
                            ? 'border-[#FF6B35] bg-orange-50 dark:bg-orange-950/40 text-[#FF6B35] ring-2 ring-[#FF6B35]/20 font-bold'
                            : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="text-xs font-bold mb-1">{pkg.name}</div>
                        <div className="text-base font-extrabold text-[#3BB273]">{pkg.price}</div>
                        <div className="text-[9px] text-gray-500 leading-tight mt-1">{pkg.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                      Pick Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs font-bold border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                      Time Slot
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs font-bold border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                    >
                      <option value="09:00 AM">09:00 AM - Morning Slot</option>
                      <option value="10:00 AM">10:00 AM - Recommended</option>
                      <option value="02:00 PM">02:00 PM - Afternoon</option>
                      <option value="05:00 PM">05:00 PM - Evening Walk/Spa</option>
                      <option value="07:00 PM">07:00 PM - Night Care</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1.5">
                    Service Address in {selectedCity}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Enter full address"
                    className="w-full px-3.5 py-2.5 text-xs border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: PROVIDER PICKER */}
            {step === 3 && (
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block">
                  Select Verified Professional in {selectedCity}
                </label>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {MOCK_PROVIDERS.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProviderId(p.id)}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                        selectedProviderId === p.id
                          ? 'border-[#FF6B35] bg-orange-50/50 dark:bg-orange-950/30 ring-2 ring-[#FF6B35]/20'
                          : 'border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={p.photo} alt={p.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-xs font-bold text-gray-900 dark:text-white">{p.name}</h4>
                            {p.verified && <ShieldCheck className="w-3.5 h-3.5 text-[#3BB273]" />}
                          </div>
                          <p className="text-[10px] text-gray-500">{p.roleTitle}</p>
                          <div className="flex items-center gap-2 text-[10px] text-gray-600 dark:text-gray-400 mt-0.5">
                            <span className="text-amber-500 font-bold">★ {p.rating}</span>
                            <span>({p.reviewCount} reviews)</span>
                            <span>• {p.distanceKm} km away</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-xs font-extrabold text-[#FF6B35]">₹{p.priceInr}</div>
                        <div className="text-[9px] text-[#3BB273] font-bold">{p.availabilityStatus}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1">
                    Special Temperament / Allergy Notes
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g. Mild anxiety with blow dryers, sensitive skin shampoo..."
                    className="w-full p-3 text-xs border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-hidden"
                  />
                </div>
              </div>
            )}

            {/* STEP 4: REVIEW & PAYMENT */}
            {step === 4 && (
              <div className="space-y-5">
                {/* Booking Summary Box */}
                <div className="bg-gray-50 dark:bg-gray-800/80 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-700 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-gray-900 dark:text-white pb-2 border-b border-gray-200 dark:border-gray-700">
                    <span>{currentServiceObj.icon} {currentServiceObj.title} ({packageType})</span>
                    <span className="text-[#FF6B35]">₹{basePrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                    <span>Pet:</span>
                    <span className="font-bold">{selectedPet === 'New Pet' ? (customPetName || 'Pet') : selectedPet}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                    <span>Provider:</span>
                    <span className="font-bold">{currentProviderObj.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                    <span>Schedule:</span>
                    <span className="font-bold">{date} @ {timeSlot}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-600 dark:text-gray-300">
                    <span>Platform Tech Fee:</span>
                    <span>₹{platformFee}</span>
                  </div>

                  {appliedCoupon && (
                    <div className="flex items-center justify-between text-[#3BB273] font-bold">
                      <span>Promo Discount ({appliedCoupon.code}):</span>
                      <span>-₹{appliedCoupon.discountInr}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-sm font-extrabold text-gray-900 dark:text-white pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span>Total Payable:</span>
                    <span className="text-base text-[#3BB273]">₹{totalAmount}</span>
                  </div>
                </div>

                {/* Coupon Code Bar */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-1">
                    Apply Promo Coupon
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter Coupon Code (e.g. PETLYNK100)"
                      className="flex-1 px-3 py-2 text-xs uppercase font-bold border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-[#3BB273] hover:bg-[#329862] text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-red-500 mt-1 font-semibold">{couponError}</p>}
                </div>

                {/* Payment Mode Selector */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2">
                    Select Payment Mode
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'UPI', label: '⚡ Instant UPI / GPay' },
                      { id: 'Card', label: '💳 Credit/Debit' },
                      { id: 'NetBanking', label: '🏦 NetBanking' },
                      { id: 'CashAfterService', label: '💵 Pay Post Service' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id as any)}
                        className={`p-2.5 rounded-xl border text-[11px] font-bold transition-all cursor-pointer ${
                          paymentMethod === pm.id
                            ? 'border-[#FF6B35] bg-orange-50 text-[#FF6B35]'
                            : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* Modal Bottom Controls */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-gray-100 dark:border-gray-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(prev => prev - 1)}
                  className="px-4 py-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:underline cursor-pointer"
                >
                  ← Back
                </button>
              ) : (
                <span className="text-xs text-gray-400">100% Satisfaction Guarantee</span>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep(prev => prev + 1)}
                  className="bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md cursor-pointer flex items-center gap-1.5"
                >
                  <span>Continue</span> <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleCompletePayment}
                  className="bg-[#3BB273] hover:bg-[#329862] text-white text-xs font-bold px-7 py-3 rounded-xl shadow-lg shadow-[#3BB273]/30 cursor-pointer flex items-center gap-2 animate-bounce-subtle"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm & Pay ₹{totalAmount}</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          /* BOOKING CONFIRMED TICKET VIEW */
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#3BB273] flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-[#3BB273] uppercase tracking-wider bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full">
                Booking Confirmed ✓
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white font-heading mt-2">
                Your Pet Care Ticket is Ready!
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Ref ID: <strong className="text-gray-900 dark:text-white">{bookingRefId}</strong> • WhatsApp notification sent to +91 {phone}
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-[#FAFAFA] dark:bg-gray-800 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 text-left max-w-md mx-auto space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
                <div className="text-xs font-bold text-gray-900 dark:text-white">
                  {currentServiceObj.icon} {currentServiceObj.title}
                </div>
                <div className="text-xs font-bold text-[#FF6B35]">₹{totalAmount} Paid ({paymentMethod})</div>
              </div>

              <div className="text-xs space-y-1 text-gray-700 dark:text-gray-300">
                <div>🐾 <strong>Pet:</strong> {selectedPet === 'New Pet' ? (customPetName || 'Pet') : selectedPet}</div>
                <div>🩺 <strong>Provider:</strong> {currentProviderObj.name} ({currentProviderObj.roleTitle})</div>
                <div>📅 <strong>Schedule:</strong> {date} @ {timeSlot}</div>
                <div>📍 <strong>Address:</strong> {address}</div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  alert(`Digital Ticket PDF downloaded for ${bookingRefId}!`);
                }}
                className="w-full sm:w-auto bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-xs font-bold px-5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download PDF Ticket
              </button>

              <button
                onClick={onClose}
                className="w-full sm:w-auto bg-[#FF6B35] text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer"
              >
                Done & Return to App
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
