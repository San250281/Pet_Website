import React, { useState } from 'react';
import { 
  Heart, 
  MapPin, 
  User, 
  Phone, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  Moon, 
  Sun,
  Smartphone
} from 'lucide-react';
import { INDIAN_CITIES } from '../data/mockData';

interface NavbarProps {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenLogin: () => void;
  onOpenProviderOnboarding: () => void;
  onOpenHealthVault: () => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  selectedCity,
  setSelectedCity,
  onOpenBooking,
  onOpenLogin,
  onOpenProviderOnboarding,
  onOpenHealthVault,
  isDarkMode,
  setIsDarkMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top micro announcement bar */}
      <div className="bg-gradient-to-r from-[#FF6B35] via-[#FF885B] to-[#3BB273] text-white text-xs font-medium py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-xs">
        <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-yellow-200" /> New
        </span>
        <span>Use code <strong className="underline tracking-wider font-bold">PETLYNK100</strong> for ₹100 Off on your first pet service!</span>
        <button 
          onClick={() => onOpenBooking()}
          className="hidden sm:inline-block underline ml-2 hover:opacity-90 cursor-pointer font-semibold"
        >
          Book Now →
        </button>
      </div>

      {/* Main Glass Navbar */}
      <nav className="glass-nav border-b border-black/5 dark:border-white/10 px-4 sm:px-8 py-3 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B35] to-[#FF885B] flex items-center justify-center text-white shadow-md shadow-[#FF6B35]/30 group-hover:scale-105 transition-transform">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight font-heading text-[#111827] dark:text-white flex items-center gap-1">
                  Petlynk<span className="w-2 h-2 rounded-full bg-[#3BB273] inline-block animate-pulse"></span>
                </span>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium tracking-wide uppercase -mt-1">
                  India's #1 Pet Care
                </span>
              </div>
            </a>

            {/* City Selector */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                className="flex items-center gap-1.5 text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-3 py-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer border border-gray-200 dark:border-gray-700"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF6B35]" />
                <span>{selectedCity}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </button>

              {cityDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 z-50">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    Select Your City
                  </div>
                  {INDIAN_CITIES.map((city) => (
                    <button
                      key={city}
                      onClick={() => {
                        setSelectedCity(city);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-xs font-medium flex items-center justify-between hover:bg-orange-50 dark:hover:bg-gray-800 transition-colors ${
                        selectedCity === city ? 'text-[#FF6B35] font-bold bg-orange-50/50 dark:bg-orange-950/20' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <span>{city}</span>
                      {selectedCity === city && <ShieldCheck className="w-3.5 h-3.5 text-[#3BB273]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-700 dark:text-gray-300">
            <button onClick={() => scrollToSection('services')} className="hover:text-[#FF6B35] transition-colors cursor-pointer">Services</button>
            <button onClick={() => scrollToSection('providers')} className="hover:text-[#FF6B35] transition-colors cursor-pointer">Providers</button>
            <button onClick={() => scrollToSection('cafes')} className="hover:text-[#FF6B35] transition-colors cursor-pointer flex items-center gap-1">
              Pet Cafes
              <span className="bg-[#3BB273]/10 text-[#3BB273] text-[10px] px-1.5 py-0.5 rounded-full font-bold">Hot</span>
            </button>
            <button onClick={() => scrollToSection('journey')} className="hover:text-[#FF6B35] transition-colors cursor-pointer">How It Works</button>
            <button onClick={() => scrollToSection('community')} className="hover:text-[#FF6B35] transition-colors cursor-pointer">Community</button>
            <button onClick={onOpenHealthVault} className="hover:text-[#FF6B35] transition-colors cursor-pointer flex items-center gap-1 text-[#6C63FF]">
              <ShieldCheck className="w-4 h-4 text-[#6C63FF]" /> Health Vault
            </button>
          </div>

          {/* Action CTAs & Dark Mode */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Theme Switcher */}
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-[#FF6B35] transition-colors cursor-pointer"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Provider Onboarding Link */}
            <button
              onClick={onOpenProviderOnboarding}
              className="text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-[#FF6B35] transition-colors cursor-pointer px-2"
            >
              Become Provider
            </button>

            {/* Login / OTP Button */}
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1.5 text-xs font-semibold bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 px-3.5 py-2 rounded-xl transition-all cursor-pointer border border-gray-200 dark:border-gray-700"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#FF6B35]" />
              <span>Login via Mobile</span>
            </button>

            {/* Book Now Primary Button */}
            <button
              onClick={() => onOpenBooking()}
              className="bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md shadow-[#FF6B35]/25 hover:shadow-lg hover:shadow-[#FF6B35]/40 transition-all cursor-pointer flex items-center gap-1.5 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Now</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 focus:outline-hidden"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-gray-200 dark:border-gray-800 flex flex-col gap-3 pb-4 px-2">
            <div className="flex items-center justify-between px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
              <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Current City:</span>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent text-xs font-bold text-[#FF6B35] focus:outline-hidden"
              >
                {INDIAN_CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <button onClick={() => scrollToSection('services')} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              🐶 Pet Services
            </button>
            <button onClick={() => scrollToSection('providers')} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              🩺 Vets & Providers
            </button>
            <button onClick={() => scrollToSection('cafes')} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              ☕ Pet Friendly Cafes
            </button>
            <button onClick={() => scrollToSection('journey')} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              📍 11-Step Booking Journey
            </button>
            <button onClick={() => scrollToSection('community')} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
              ❤️ Pet Parents Community
            </button>
            <button onClick={() => { setMobileMenuOpen(false); onOpenHealthVault(); }} className="text-left px-3 py-2 rounded-xl text-sm font-semibold text-[#6C63FF] hover:bg-purple-50 dark:hover:bg-purple-950/20 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Digital Vaccination Records
            </button>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenLogin(); }}
                className="w-full text-center py-2.5 rounded-xl text-xs font-bold bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
              >
                📱 Mobile OTP Login
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
                className="w-full text-center py-3 rounded-xl text-xs font-bold bg-[#FF6B35] text-white shadow-md shadow-[#FF6B35]/30"
              >
                Book trusted Pet Care in 2 mins →
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
