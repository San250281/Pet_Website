import React, { useState } from 'react';
import { MOCK_TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';
import { 
  Star, 
  Quote, 
  ShieldCheck, 
  Users, 
  Award, 
  HeartHandshake, 
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const StatsAndTestimonials: React.FC = () => {
  const [selectedPersona, setSelectedPersona] = useState<string>('All');
  const [activeSlide, setActiveSlide] = useState(0);

  const personas = ['All', 'Pet Owner', 'Veterinarian', 'Trainer', 'Cafe Owner'];

  const filteredTestimonials = selectedPersona === 'All' 
    ? MOCK_TESTIMONIALS 
    : MOCK_TESTIMONIALS.filter(t => t.persona === selectedPersona);

  return (
    <section className="py-20 bg-white dark:bg-gray-950 transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Animated Statistics Metric Grid */}
        <div className="bg-gradient-to-r from-[#FF6B35] via-[#FF885B] to-[#3BB273] rounded-3xl p-8 sm:p-12 text-white shadow-2xl mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center relative z-10">
            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight">
                50,000+
              </div>
              <div className="text-xs sm:text-sm font-medium opacity-90">
                Happy Pets Cared For
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight">
                5,000+
              </div>
              <div className="text-xs sm:text-sm font-medium opacity-90">
                Monthly Bookings
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight">
                1,000+
              </div>
              <div className="text-xs sm:text-sm font-medium opacity-90">
                Vetted Professionals
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight flex items-center justify-center gap-1">
                4.9★
              </div>
              <div className="text-xs sm:text-sm font-medium opacity-90">
                Average Customer Rating
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-[#3BB273] text-xs font-bold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-3.5 h-3.5" /> Loved Across India
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white font-heading">
            Stories From Our Pet Care Ecosystem
          </h2>
          <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Hear from pet owners, doctors, trainers, and cafe partners using Petlynk every day.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {personas.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPersona(p)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                selectedPersona === p
                  ? 'bg-[#3BB273] text-white border-[#3BB273] shadow-md shadow-[#3BB273]/20'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#FAFAFA] dark:bg-gray-900 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-[#3BB273]">
                    {t.persona}
                  </span>
                </div>

                <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 dark:border-gray-800">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1">
                    {t.name} {t.verified && <ShieldCheck className="w-3.5 h-3.5 text-[#3BB273]" />}
                  </h4>
                  <p className="text-[10px] text-gray-400">{t.petInfo} • {t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
