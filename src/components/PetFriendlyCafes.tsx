import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { MOCK_CAFES } from '../data/mockData';
import { Cafe } from '../types';
import { 
  Coffee, 
  MapPin, 
  Star, 
  Check, 
  Tag, 
  Calendar, 
  Users, 
  Clock, 
  X, 
  Sparkles,
  CupSoda,
  ShieldCheck,
  Navigation
} from 'lucide-react';

interface PetFriendlyCafesProps {
  selectedCity: string;
}

export const PetFriendlyCafes: React.FC<PetFriendlyCafesProps> = ({ selectedCity }) => {
  const [selectedCafeForReserve, setSelectedCafeForReserve] = useState<Cafe | null>(null);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [couponInput, setCouponInput] = useState('');
  const [reservationSuccess, setReservationSuccess] = useState(false);
  const [guests, setGuests] = useState('2');
  const [petsCount, setPetsCount] = useState('1');
  const [resDate, setResDate] = useState('2026-07-30');
  const [resTime, setResTime] = useState('05:00 PM');

  const handleApplyCoupon = (cafe: Cafe) => {
    const code = couponInput.trim().toUpperCase() || cafe.couponCode || 'SNOOPYFREE';
    setAppliedCouponCode(code);
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSuccess(true);
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
  };

  return (
    <section id="cafes" className="py-20 bg-[#FAFAFA] dark:bg-[#0b0f19] border-y border-gray-200/80 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/40 text-[#8B5CF6] text-xs font-bold uppercase tracking-wider mb-3">
            <Coffee className="w-3.5 h-3.5" /> Curated Pet Friendly Cafes in {selectedCity}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white font-heading">
            Dine Out With Your Fur-Baby
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Discover eateries with off-leash play patios, gourmet doggy menus, complimentary pupcups, and instant table reservations.
          </p>
        </div>

        {/* Interactive Map & Cafe Listings Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Simulated Map (5 cols) */}
          <div className="lg:col-span-5 bg-white dark:bg-gray-900 rounded-3xl p-5 border border-gray-200/80 dark:border-gray-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-900 dark:text-white">
                <Navigation className="w-4 h-4 text-[#FF6B35]" />
                <span>Live Map View ({selectedCity})</span>
              </div>
              <span className="text-[10px] font-bold text-[#3BB273] bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                3 Cafes Nearby
              </span>
            </div>

            {/* Map Visual Box */}
            <div className="relative rounded-2xl overflow-hidden h-72 bg-slate-100 dark:bg-slate-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
              {/* Map background pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-70"></div>
              
              {/* Animated Map Pins */}
              <div className="absolute top-12 left-16 animate-bounce">
                <div className="bg-[#FF6B35] text-white p-2 rounded-2xl shadow-lg flex items-center gap-1 text-[10px] font-bold">
                  <span>☕ Snoopy Bistro</span>
                </div>
              </div>

              <div className="absolute bottom-16 right-16 animate-bounce" style={{ animationDelay: '0.5s' }}>
                <div className="bg-[#8B5CF6] text-white p-2 rounded-2xl shadow-lg flex items-center gap-1 text-[10px] font-bold">
                  <span>🐾 Barking Cats</span>
                </div>
              </div>

              <div className="absolute top-28 right-24 animate-bounce" style={{ animationDelay: '1s' }}>
                <div className="bg-[#3BB273] text-white p-2 rounded-2xl shadow-lg flex items-center gap-1 text-[10px] font-bold">
                  <span>☕ Paws & Beans</span>
                </div>
              </div>

              {/* Map Badge */}
              <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 text-[10px] font-bold text-gray-700 dark:text-gray-300">
                📍 Showing Top Rated Outlets in {selectedCity}
              </div>
            </div>

            <div className="p-3 bg-purple-50 dark:bg-purple-950/30 rounded-2xl border border-purple-100 dark:border-purple-900/40 text-xs font-semibold text-[#8B5CF6] flex items-center gap-2">
              <CupSoda className="w-5 h-5 shrink-0" />
              <span>Petlynk Users receive 1 Free Whipped Pupcup with every table reservation!</span>
            </div>
          </div>

          {/* Cafe Cards (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {MOCK_CAFES.map((cafe) => (
              <div
                key={cafe.id}
                className="bg-white dark:bg-gray-900 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 shadow-md hover:shadow-xl transition-all flex flex-col sm:flex-row gap-6 items-center"
              >
                <img
                  src={cafe.image}
                  alt={cafe.name}
                  className="w-full sm:w-48 h-44 rounded-2xl object-cover shrink-0"
                />

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white font-heading">
                      {cafe.name}
                    </h3>
                    <span className="flex items-center gap-1 text-xs font-extrabold text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-lg">
                      <Star className="w-3.5 h-3.5 fill-current" /> {cafe.rating}
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" /> {cafe.address}
                  </p>

                  {/* Pet Policy Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cafe.petPolicy.offLeashZone && (
                      <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-[#3BB273] px-2 py-0.5 rounded-md">
                        ✓ Off-Leash Zone
                      </span>
                    )}
                    {cafe.petPolicy.pupMenu && (
                      <span className="text-[10px] font-bold bg-purple-50 dark:bg-purple-950/40 text-[#8B5CF6] px-2 py-0.5 rounded-md">
                        ✓ Pupcup & Gourmet Menu
                      </span>
                    )}
                    {cafe.petPolicy.waterBowls && (
                      <span className="text-[10px] font-bold bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 px-2 py-0.5 rounded-md">
                        ✓ Fresh Water Bowls
                      </span>
                    )}
                  </div>

                  {/* Coupon Callout */}
                  {cafe.couponCode && (
                    <div className="text-[11px] font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30 px-2.5 py-1 rounded-xl flex items-center justify-between border border-orange-200 dark:border-orange-900/40">
                      <span>🏷️ {cafe.discountText}</span>
                      <span className="bg-white dark:bg-gray-800 text-[#FF6B35] px-2 py-0.5 rounded-md border font-mono">
                        {cafe.couponCode}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-gray-500">
                      Avg ₹{cafe.priceForTwo} for two
                    </span>

                    <button
                      onClick={() => {
                        setSelectedCafeForReserve(cafe);
                        setReservationSuccess(false);
                      }}
                      className="bg-[#8B5CF6] hover:bg-[#7c4dff] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-md cursor-pointer transition-colors"
                    >
                      Reserve Table →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Table Reservation Modal */}
      {selectedCafeForReserve && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setSelectedCafeForReserve(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!reservationSuccess ? (
              <form onSubmit={handleConfirmReservation} className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-950/40 text-[#8B5CF6]">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading">
                      Reserve at {selectedCafeForReserve.name}
                    </h3>
                    <p className="text-xs text-gray-500">{selectedCafeForReserve.area}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-500 block mb-1">Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="4">4 People</option>
                      <option value="6">6+ Group</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-500 block mb-1">Pets Attending</label>
                    <select
                      value={petsCount}
                      onChange={(e) => setPetsCount(e.target.value)}
                      className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800 font-bold text-[#8B5CF6]"
                    >
                      <option value="1">🐾 1 Pet</option>
                      <option value="2">🐾🐾 2 Pets</option>
                      <option value="3">🐾🐾🐾 3+ Pets</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-gray-500 block mb-1">Date</label>
                    <input
                      type="date"
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-500 block mb-1">Time</label>
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full p-2.5 text-xs border rounded-xl bg-gray-50 dark:bg-gray-800"
                    >
                      <option value="12:30 PM">12:30 PM</option>
                      <option value="05:00 PM">05:00 PM (Sunset)</option>
                      <option value="07:30 PM">07:30 PM</option>
                    </select>
                  </div>
                </div>

                {/* Coupon Code Input */}
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">Cafe Coupon Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder={selectedCafeForReserve.couponCode || 'SNOOPYFREE'}
                      className="flex-1 p-2 text-xs uppercase font-bold border rounded-xl bg-gray-50 dark:bg-gray-800"
                    />
                    <button
                      type="button"
                      onClick={() => handleApplyCoupon(selectedCafeForReserve)}
                      className="bg-[#8B5CF6] text-white text-xs font-bold px-3 py-2 rounded-xl cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedCouponCode && (
                    <p className="text-[11px] font-bold text-[#3BB273] mt-1">
                      ✓ Coupon {appliedCouponCode} applied! Free Pupcup & 15% discount unlocked.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#8B5CF6] hover:bg-[#7c4dff] text-white text-xs font-bold py-3.5 rounded-2xl shadow-lg cursor-pointer transition-all mt-2"
                >
                  Confirm Free Table Reservation
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-purple-100 text-[#8B5CF6] flex items-center justify-center mx-auto text-2xl font-bold">
                  ☕
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
                  Table Reserved!
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">
                  Your VIP table at <strong>{selectedCafeForReserve.name}</strong> is locked for <strong>{resDate} @ {resTime}</strong> for {guests} guests & {petsCount} pet(s).
                </p>
                <div className="bg-purple-50 dark:bg-purple-950/40 p-3 rounded-2xl text-xs font-bold text-[#8B5CF6]">
                  🎁 Show this screen to receive 1 Free Pupcup on arrival!
                </div>
                <button
                  onClick={() => setSelectedCafeForReserve(null)}
                  className="bg-gray-900 text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer"
                >
                  Close & Return
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </section>
  );
};
