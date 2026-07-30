import React from 'react';
import { 
  ShieldCheck, 
  Clock, 
  Lock, 
  MapPin, 
  Zap, 
  Star, 
  FileText, 
  Repeat, 
  Tag, 
  Store,
  CheckCircle,
  Sparkles
} from 'lucide-react';

export const WhyPetlynk: React.FC = () => {
  const pillars = [
    {
      title: 'Verified Professionals',
      icon: <ShieldCheck className="w-6 h-6 text-[#3BB273]" />,
      desc: '100% background-checked, ID-verified vets, groomers, walkers & trainers.',
      badge: 'Background Checked'
    },
    {
      title: 'Real-time Availability',
      icon: <Clock className="w-6 h-6 text-[#FF6B35]" />,
      desc: 'Live provider calendar sync. Book instant slots with zero phone call delays.',
      badge: 'Live Slots'
    },
    {
      title: 'Secure Payments',
      icon: <Lock className="w-6 h-6 text-[#6C63FF]" />,
      desc: '256-Bit SSL encrypted transactions via UPI, GPay, Credit/Debit cards.',
      badge: 'Bank-Grade'
    },
    {
      title: 'GPS Walk Tracking',
      icon: <MapPin className="w-6 h-6 text-[#3BB273]" />,
      desc: 'Follow your dog’s route live on satellite maps with distance & duration logs.',
      badge: 'Live Map'
    },
    {
      title: 'Instant Booking',
      icon: <Zap className="w-6 h-6 text-[#FF6B35]" />,
      desc: 'Complete end-to-end pet care reservation in under 120 seconds.',
      badge: 'Speed First'
    },
    {
      title: 'Ratings & Reviews',
      icon: <Star className="w-6 h-6 text-amber-500 fill-amber-500" />,
      desc: 'Authentic reviews and photo feedback strictly from verified pet owners.',
      badge: '4.95 ★ Avg'
    },
    {
      title: 'Digital Health Records',
      icon: <FileText className="w-6 h-6 text-[#6C63FF]" />,
      desc: 'Cloud vaccine passport, microchip ID, medical reports & WhatsApp reminders.',
      badge: 'Smart Vault'
    },
    {
      title: 'Recurring Bookings',
      icon: <Repeat className="w-6 h-6 text-[#3BB273]" />,
      desc: 'Schedule weekly dog walks or monthly grooming routines with automated discounts.',
      badge: 'Auto-Schedule'
    },
    {
      title: 'Coupon Discounts',
      icon: <Tag className="w-6 h-6 text-[#FF6B35]" />,
      desc: 'Save up to ₹300 per booking with seasonal promos, cafe vouchers & loyalty perks.',
      badge: 'Up to 20% Off'
    },
    {
      title: 'Provider Marketplace',
      icon: <Store className="w-6 h-6 text-[#6C63FF]" />,
      desc: 'Explore nearby pet resorts, home grooms, clinics and pet cafes in your city.',
      badge: 'All-in-One'
    },
  ];

  return (
    <section className="py-20 bg-[#FAFAFA] dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/40 text-[#6C63FF] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Why India Chooses Petlynk
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white font-heading">
            Built for Complete Peace of Mind
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400">
            We combine high-touch compassionate care with modern technology to deliver unmatched trust for pet parents.
          </p>
        </div>

        {/* 10 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-900 rounded-[20px] p-5 border border-gray-200/80 dark:border-gray-800 shadow-xs hover:shadow-xl hover:border-[#FF6B35]/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-900 dark:text-white font-heading mb-2 group-hover:text-[#FF6B35] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center gap-1 text-[11px] font-bold text-[#3BB273]">
                <CheckCircle className="w-3.5 h-3.5" /> Guaranteed Feature
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
