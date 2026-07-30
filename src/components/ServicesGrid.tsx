import React, { useState } from 'react';
import { 
  PET_SERVICES 
} from '../data/mockData';
import { ServiceItem } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  X, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  Zap,
  Info
} from 'lucide-react';

interface ServicesGridProps {
  onOpenBooking: (serviceId: string) => void;
  onOpenHealthVault: () => void;
  onOpenCommunity: () => void;
  onOpenCafes: () => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  onOpenBooking,
  onOpenHealthVault,
  onOpenCommunity,
  onOpenCafes,
}) => {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const handleServiceClick = (service: ServiceItem) => {
    if (service.id === 'vaccination') {
      onOpenHealthVault();
    } else if (service.id === 'community') {
      const el = document.getElementById('community');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else onOpenCommunity();
    } else if (service.id === 'cafes') {
      const el = document.getElementById('cafes');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else onOpenCafes();
    } else {
      onOpenBooking(service.id);
    }
  };

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-950 transition-colors relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-[#3BB273] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" /> 9 Pet Care Verticals
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white font-heading">
            Tailored Care for Every Stage of Your Pet's Life
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400">
            From luxury grooming spas to 24/7 video vets and pet-friendly cafes, manage all pet care needs seamlessly.
          </p>
        </div>

        {/* Services 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PET_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group relative bg-[#FAFAFA] dark:bg-gray-900/80 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 hover:border-[#FF6B35]/40 hover:shadow-2xl hover:shadow-[#FF6B35]/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Top Header Row */}
                <div className="flex items-center justify-between mb-4">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-transform group-hover:scale-110"
                    style={{ backgroundColor: service.lightBg }}
                  >
                    {service.icon}
                  </div>
                  <span 
                    className="text-[11px] font-bold px-3 py-1 rounded-full border text-gray-800 dark:text-gray-200"
                    style={{ borderColor: `${service.color}40`, backgroundColor: `${service.color}15`, color: service.color }}
                  >
                    {service.tag}
                  </span>
                </div>

                {/* Image Illustration */}
                <div className="relative rounded-2xl overflow-hidden h-44 mb-5 border border-gray-100 dark:border-gray-800">
                  <img
                    src={service.illustrationUrl}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg">
                    {service.badge || 'Verified'}
                  </div>
                </div>

                {/* Title & Pricing */}
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading group-hover:text-[#FF6B35] transition-colors">
                    {service.title}
                  </h3>
                  <span className="text-xs font-bold text-[#3BB273] shrink-0">
                    {service.priceRange}
                  </span>
                </div>

                {/* Short Description */}
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                {/* Key Features Bullets */}
                <ul className="space-y-1.5 mb-6">
                  {service.popularFeatures.slice(0, 3).map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300 font-medium">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#3BB273] flex items-center justify-center text-[10px] shrink-0">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200/60 dark:border-gray-800">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                  title="View Details"
                >
                  <Info className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleServiceClick(service)}
                  className="flex-1 bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold py-3 rounded-xl shadow-md shadow-[#FF6B35]/20 hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Book {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 dark:border-gray-800 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{activeModalService.icon}</span>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
                  {activeModalService.title}
                </h3>
                <span className="text-xs font-bold text-[#FF6B35]">
                  {activeModalService.priceRange}
                </span>
              </div>
            </div>

            <img
              src={activeModalService.illustrationUrl}
              alt={activeModalService.title}
              className="w-full h-48 object-cover rounded-2xl mb-4"
            />

            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
              {activeModalService.longDesc}
            </p>

            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
              Included Features & Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {activeModalService.popularFeatures.map((f, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 text-xs font-semibold text-gray-800 dark:text-gray-200">
                  <ShieldCheck className="w-4 h-4 text-[#3BB273]" />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                onClick={() => setActiveModalService(null)}
                className="px-5 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:underline cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const s = activeModalService;
                  setActiveModalService(null);
                  handleServiceClick(s);
                }}
                className="bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-lg cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Proceed to Book</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
