import React, { useState } from 'react';
import { MOCK_PROVIDERS } from '../data/mockData';
import { Provider } from '../types';
import { 
  Star, 
  ShieldCheck, 
  Heart, 
  MapPin, 
  Clock, 
  Calendar, 
  Filter, 
  Search,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface ProviderMarketplaceProps {
  onOpenBookingWithProvider: (providerId: string, category: string) => void;
  selectedCity: string;
}

export const ProviderMarketplace: React.FC<ProviderMarketplaceProps> = ({
  onOpenBookingWithProvider,
  selectedCity,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [favorites, setFavorites] = useState<string[]>(['p1']);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const categories = ['All', 'Vet', 'Grooming', 'Walking', 'Training', 'Boarding'];

  const filteredProviders = MOCK_PROVIDERS.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.area.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="providers" className="py-20 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-[#3BB273] text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" /> 1,000+ Vetted Professionals in {selectedCity}
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white font-heading">
              Trusted Pet Care Experts Near You
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              Book top veterinarians, master grooming stylists, and certified behavior coaches.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search provider name or area..."
              className="w-full pl-10 pr-4 py-2.5 text-xs font-medium border border-gray-200 dark:border-gray-700 rounded-2xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-hidden focus:border-[#FF6B35]"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap border ${
                selectedCategory === cat
                  ? 'bg-[#FF6B35] text-white border-[#FF6B35] shadow-md shadow-[#FF6B35]/25'
                  : 'bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat === 'All' ? '🌟 All Professionals' : cat}
            </button>
          ))}
        </div>

        {/* Provider Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProviders.map((provider) => {
            const isFav = favorites.includes(provider.id);

            return (
              <div
                key={provider.id}
                className="bg-[#FAFAFA] dark:bg-gray-900/90 rounded-3xl p-6 border border-gray-200/80 dark:border-gray-800 hover:border-[#FF6B35]/40 hover:shadow-2xl hover:shadow-[#FF6B35]/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 group relative"
              >
                <div>
                  {/* Top Header: Photo, Favorite, Verified */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={provider.photo}
                          alt={provider.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-white dark:border-gray-800 shadow-md group-hover:scale-105 transition-transform"
                        />
                        {provider.verified && (
                          <div className="absolute -bottom-1 -right-1 bg-[#3BB273] text-white p-1 rounded-full shadow-xs" title="Identity & Police Verified">
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-1">
                          <h3 className="text-base font-bold text-gray-900 dark:text-white font-heading group-hover:text-[#FF6B35] transition-colors">
                            {provider.name}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium line-clamp-1">
                          {provider.roleTitle}
                        </p>
                        <div className="flex items-center gap-2 mt-1 text-[11px] font-semibold text-gray-600 dark:text-gray-300">
                          <span className="flex items-center text-amber-500 font-extrabold gap-0.5">
                            <Star className="w-3.5 h-3.5 fill-current" /> {provider.rating}
                          </span>
                          <span>({provider.reviewCount})</span>
                          <span>• {provider.experienceYears} yrs exp</span>
                        </div>
                      </div>
                    </div>

                    {/* Favorite Button */}
                    <button
                      onClick={() => toggleFavorite(provider.id)}
                      className={`p-2 rounded-xl transition-all cursor-pointer ${
                        isFav 
                          ? 'bg-rose-50 text-rose-500 dark:bg-rose-950/40' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-rose-500'
                      }`}
                      title={isFav ? 'Remove Favorite' : 'Save Provider'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-4 line-clamp-2">
                    "{provider.bio}"
                  </p>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {provider.badges.map((badge, idx) => (
                      <span key={idx} className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-200/60 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Meta & Book Button */}
                <div>
                  <div className="flex items-center justify-between text-xs py-3 border-t border-gray-200/60 dark:border-gray-800/80 mb-4">
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" />
                      <span>{provider.area}, {provider.city} ({provider.distanceKm} km)</span>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[#FF6B35]">₹{provider.priceInr}</div>
                      <div className="text-[9px] text-[#3BB273] font-bold">{provider.availabilityStatus}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenBookingWithProvider(provider.id, provider.category)}
                    className="w-full bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold py-3 rounded-2xl shadow-md shadow-[#FF6B35]/20 transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Session with {provider.name.split(' ')[0]}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
