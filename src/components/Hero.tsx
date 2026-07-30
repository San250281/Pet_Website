import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Star, 
  ArrowRight, 
  Heart, 
  Clock, 
  MapPin, 
  Zap,
  ChevronRight,
  Dog,
  Shield,
  Activity
} from 'lucide-react';
import { PET_SERVICES } from '../data/mockData';

interface HeroProps {
  onOpenBooking: (serviceId?: string) => void;
  onOpenProviderOnboarding: () => void;
  selectedCity: string;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onOpenProviderOnboarding,
  selectedCity,
}) => {
  const [selectedQuickService, setSelectedQuickService] = useState('grooming');

  const heroServices = [
    { name: 'Grooming', icon: '🐶', id: 'grooming' },
    { name: 'Boarding', icon: '🏠', id: 'boarding' },
    { name: 'Dog Walking', icon: '🚶', id: 'walking' },
    { name: 'Training', icon: '🎓', id: 'training' },
    { name: 'Vet Consultation', icon: '🩺', id: 'vet' },
    { name: 'Pet Cafes', icon: '☕', id: 'cafes' },
    { name: 'Insurance', icon: '🛡', id: 'insurance' },
    { name: 'Community', icon: '❤️', id: 'community' },
    { name: 'Vaccination Records', icon: '💉', id: 'vaccination' },
  ];

  const currentServiceObj = PET_SERVICES.find(s => s.id === selectedQuickService) || PET_SERVICES[0];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#FAFAFA] via-[#FFF8F5] to-[#FAFAFA] dark:from-[#0b0f19] dark:via-[#131b2e] dark:to-[#0b0f19]">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-[#FF6B35]/15 via-[#3BB273]/10 to-[#6C63FF]/15 blur-3xl pointer-events-none rounded-full"></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Checklist */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 dark:bg-orange-500/20 border border-[#FF6B35]/30 text-[#FF6B35] text-xs font-bold tracking-wide animate-pulse-subtle">
              <span className="flex h-2 w-2 rounded-full bg-[#FF6B35]"></span>
              <span>Trusted by 50,000+ Pet Parents in {selectedCity} & India</span>
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B35]" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-heading leading-[1.12]">
              Everything Your Pet Needs.{' '}
              <span className="bg-gradient-to-r from-[#FF6B35] via-[#e05624] to-[#3BB273] bg-clip-text text-transparent">
                One Beautiful App.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl font-normal leading-relaxed">
              Book verified pet groomers, boarding resorts, walkers, trainers, and top veterinarians in under 2 minutes.
            </p>

            {/* Interactive Grid Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
              {heroServices.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedQuickService(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-left cursor-pointer ${
                    selectedQuickService === item.id
                      ? 'bg-white dark:bg-gray-800 border-[#FF6B35] text-[#FF6B35] shadow-md shadow-[#FF6B35]/15 ring-2 ring-[#FF6B35]/20 scale-102'
                      : 'bg-white/60 dark:bg-gray-800/60 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800'
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="truncate">{item.name}</span>
                  {selectedQuickService === item.id && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6B35] ml-auto shrink-0" />
                  )}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={() => onOpenBooking(selectedQuickService)}
                className="bg-[#FF6B35] hover:bg-[#e05825] text-white text-base font-bold px-8 py-4 rounded-2xl shadow-xl shadow-[#FF6B35]/30 hover:shadow-2xl hover:shadow-[#FF6B35]/45 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <Calendar className="w-5 h-5" />
                <span>Book a Service</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenProviderOnboarding}
                className="bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 border-2 border-gray-200 dark:border-gray-700 text-base font-bold px-7 py-4 rounded-2xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-5 h-5 text-[#3BB273]" />
                <span>Become a Provider</span>
              </button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-800 grid grid-cols-3 gap-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950/40 text-[#FF6B35]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-gray-900 dark:text-white font-heading">Under 2 Mins</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">Instant Booking</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 text-[#3BB273]">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-gray-900 dark:text-white font-heading">100% Vetted</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">BG Checked Pros</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950/40 text-[#6C63FF]">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-gray-900 dark:text-white font-heading">4.95 ★★★★★</div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">Verified Reviews</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Illustration & Floating Live Booking Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Decorative Image Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border-4 border-white dark:border-gray-800 bg-white dark:bg-gray-900 group">
                <img
                  src={currentServiceObj.illustrationUrl}
                  alt={currentServiceObj.title}
                  className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="inline-flex items-center gap-1.5 bg-[#FF6B35] text-white px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
                      {currentServiceObj.icon} {currentServiceObj.title}
                    </span>
                    <span className="text-xs font-bold bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg">
                      {currentServiceObj.priceRange}
                    </span>
                  </div>
                  <p className="text-xs text-gray-200 line-clamp-2 mt-1 font-medium">
                    {currentServiceObj.shortDesc}
                  </p>
                </div>
              </div>

              {/* Floating Glass Booking UI Widget 1 (Top Right) */}
              <div className="absolute -top-6 -right-4 sm:-right-6 glass-panel rounded-2xl p-3.5 shadow-xl border border-white/80 dark:border-gray-700/80 animate-float w-56 hidden sm:block">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-[#3BB273] flex items-center justify-center font-bold text-sm shrink-0">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1">
                      <span>Live GPS Walk</span>
                      <span className="w-2 h-2 rounded-full bg-[#3BB273] animate-ping"></span>
                    </div>
                    <div className="text-[10px] text-gray-500 dark:text-gray-400">Pawsome Walker near HSR</div>
                  </div>
                </div>
                <div className="mt-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded-lg flex items-center justify-between">
                  <span>Progress: 1.4 km</span>
                  <span>18 mins left</span>
                </div>
              </div>

              {/* Floating Glass Booking UI Widget 2 (Bottom Left) */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 glass-panel rounded-2xl p-4 shadow-2xl border border-white/80 dark:border-gray-700/80 animate-float-delayed w-64">
                <div className="flex items-center justify-between text-xs font-bold text-gray-900 dark:text-white mb-2">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#FF6B35]" /> Instant Booking
                  </span>
                  <span className="text-[10px] text-[#3BB273] font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                    Confirmed ✓
                  </span>
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-300 font-medium mb-2">
                  Full Spa Grooming for <strong className="text-gray-900 dark:text-white">Bruno (Labrador)</strong>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800">
                  <div className="text-[11px] text-gray-500 dark:text-gray-400">
                    Slot: <span className="font-bold text-gray-800 dark:text-gray-200">Today, 4:00 PM</span>
                  </div>
                  <button 
                    onClick={() => onOpenBooking(selectedQuickService)}
                    className="text-[11px] font-bold text-[#FF6B35] hover:underline flex items-center cursor-pointer"
                  >
                    View Ticket <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
