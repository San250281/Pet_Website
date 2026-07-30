import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesGrid } from './components/ServicesGrid';
import { BookingJourneyTimeline } from './components/BookingJourneyTimeline';
import { LiveBookingEngine } from './components/LiveBookingEngine';
import { WhyPetlynk } from './components/WhyPetlynk';
import { ProviderMarketplace } from './components/ProviderMarketplace';
import { PetFriendlyCafes } from './components/PetFriendlyCafes';
import { CommunityHub } from './components/CommunityHub';
import { MobileAppPreview } from './components/MobileAppPreview';
import { StatsAndTestimonials } from './components/StatsAndTestimonials';
import { HealthVaultModal } from './components/HealthVaultModal';
import { MobileLoginModal } from './components/MobileLoginModal';
import { PartnerLogos } from './components/PartnerLogos';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>('Bengaluru');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Modals state
  const [bookingOpen, setBookingOpen] = useState<boolean>(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<string>('grooming');
  
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [loginModalMode, setLoginModalMode] = useState<'login' | 'provider'>('login');

  const [healthVaultOpen, setHealthVaultOpen] = useState<boolean>(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) setPreselectedServiceId(serviceId);
    setBookingOpen(true);
  };

  const handleOpenLogin = () => {
    setLoginModalMode('login');
    setLoginModalOpen(true);
  };

  const handleOpenProviderOnboarding = () => {
    setLoginModalMode('provider');
    setLoginModalOpen(true);
  };

  return (
    <div className={`min-h-screen bg-[#FAFAFA] dark:bg-[#0b0f19] text-[#111827] dark:text-gray-100 transition-colors font-sans selection:bg-[#FF6B35] selection:text-white`}>
      
      {/* Sticky Header Navbar */}
      <Navbar
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        onOpenBooking={handleOpenBooking}
        onOpenLogin={handleOpenLogin}
        onOpenProviderOnboarding={handleOpenProviderOnboarding}
        onOpenHealthVault={() => setHealthVaultOpen(true)}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenProviderOnboarding={handleOpenProviderOnboarding}
          selectedCity={selectedCity}
        />

        {/* Partner Logos Carousel */}
        <PartnerLogos />

        {/* 9 Pet Vertical Services Grid */}
        <ServicesGrid
          onOpenBooking={handleOpenBooking}
          onOpenHealthVault={() => setHealthVaultOpen(true)}
          onOpenCommunity={() => {
            const el = document.getElementById('community');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenCafes={() => {
            const el = document.getElementById('cafes');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 11-Step Booking Journey Timeline */}
        <BookingJourneyTimeline
          onStartBooking={() => handleOpenBooking()}
        />

        {/* Why Petlynk 10 Core Pillars */}
        <WhyPetlynk />

        {/* Provider Marketplace */}
        <ProviderMarketplace
          onOpenBookingWithProvider={(providerId, category) => {
            handleOpenBooking(category.toLowerCase());
          }}
          selectedCity={selectedCity}
        />

        {/* Pet Friendly Cafes & Interactive Map */}
        <PetFriendlyCafes
          selectedCity={selectedCity}
        />

        {/* Community Hub Feed */}
        <CommunityHub />

        {/* 3D Floating Glassmorphic Mobile App Preview */}
        <MobileAppPreview />

        {/* Statistics & Customer Testimonials */}
        <StatsAndTestimonials />

        {/* Call to Action Banner */}
        <CTASection
          onOpenBooking={() => handleOpenBooking()}
          onOpenProviderOnboarding={handleOpenProviderOnboarding}
          onOpenLogin={handleOpenLogin}
        />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* MODALS */}
      {/* 1. Interactive Live Booking Engine Drawer */}
      <LiveBookingEngine
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedServiceId={preselectedServiceId}
        selectedCity={selectedCity}
      />

      {/* 2. Digital Vaccination Records & Health Vault Modal */}
      <HealthVaultModal
        isOpen={healthVaultOpen}
        onClose={() => setHealthVaultOpen(false)}
      />

      {/* 3. Mobile Login & Provider Onboarding Modal */}
      <MobileLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        mode={loginModalMode}
      />

    </div>
  );
}
