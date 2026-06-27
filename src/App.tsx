import React, { useState, useEffect } from 'react';
import { 
  User, Shield, ShieldAlert, BadgeAlert, Heart, Calendar, Menu, BellRing, Settings, Sparkles, LogOut, CheckCircle
} from 'lucide-react';
import { seedDatabase } from './lib/db';
import CustomerBooking from './components/CustomerBooking';
import ProviderDashboard from './components/ProviderDashboard';
import AdminDashboard from './components/AdminDashboard';
import NotificationCenter from './components/NotificationCenter';
import LoginGate from './components/LoginGate';
import CommunityBoard from './components/CommunityBoard';

export default function App() {
  // Current active viewport ('customer' | 'provider' | 'admin')
  const [activeRole, setActiveRole] = useState<'customer' | 'provider' | 'admin'>(() => {
    return (localStorage.getItem('pet_booking_current_user_role') as any) || 'customer';
  });

  // Current active view tab ('booking' | 'community')
  const [activeTab, setActiveTab] = useState<'booking' | 'community'>('booking');

  // Trigger state increments to sync states across relative role changes
  const [dbTick, setDbTick] = useState<number>(0);

  // Expanded details for appointment list tracking
  const [activeBookingId, setActiveBookingId] = useState<string | null>(null);

  // User session credentials state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('pet_booking_logged_in') === 'true';
  });
  const [currentUserEmail, setCurrentUserEmail] = useState<string>(() => {
    return localStorage.getItem('pet_booking_current_user_email') || '';
  });
  const [currentUserName, setCurrentUserName] = useState<string>(() => {
    return localStorage.getItem('pet_booking_current_user_name') || '';
  });
  const [currentUserRole, setCurrentUserRole] = useState<'customer' | 'provider' | 'admin'>(() => {
    return (localStorage.getItem('pet_booking_current_user_role') as any) || 'customer';
  });

  // Run database seeds once
  useEffect(() => {
    seedDatabase();
    setDbTick(prev => prev + 1);
  }, []);

  const handleStateUpdate = () => {
    setDbTick(prev => prev + 1);
  };

  const handleLoginSuccess = (email: string, name: string, role: 'customer' | 'provider' | 'admin') => {
    localStorage.setItem('pet_booking_logged_in', 'true');
    localStorage.setItem('pet_booking_current_user_email', email);
    localStorage.setItem('pet_booking_current_user_name', name);
    localStorage.setItem('pet_booking_current_user_role', role);
    setIsLoggedIn(true);
    setCurrentUserEmail(email);
    setCurrentUserName(name);
    setCurrentUserRole(role);
    setActiveRole(role);
    setDbTick(prev => prev + 1);
  };

  const handleLogout = () => {
    localStorage.removeItem('pet_booking_logged_in');
    localStorage.removeItem('pet_booking_current_user_email');
    localStorage.removeItem('pet_booking_current_user_name');
    localStorage.removeItem('pet_booking_current_user_role');
    setIsLoggedIn(false);
    setCurrentUserEmail('');
    setCurrentUserName('');
    setCurrentUserRole('customer');
  };

  if (!isLoggedIn) {
    return <LoginGate onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans" id="pet-booking-applet">
      {/* GLOBAL SYSTEM BAR */}
      <header className="bg-white border-b border-slate-150 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
              🐾
            </div>
            <div>
              <h2 className="font-black text-base md:text-lg tracking-tight text-slate-950 flex items-center gap-2">
                Paws & Claws Care Engine
              </h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Unified Service booking & fulfillment center
              </p>
            </div>
          </div>

          {/* SIMULATED ROLE SELECTORS ON TAB PANEL */}
          <div className="flex bg-slate-100 p-1.5 rounded-xl border border-slate-200" role="tablist">
            {[
              { id: 'customer', label: 'Pet Owner / Client', icon: Heart, theme: 'hover:text-indigo-600 text-slate-600' },
              { id: 'provider', label: 'Service Provider', icon: Calendar, theme: 'hover:text-emerald-600 text-slate-600' },
              { id: 'admin', label: 'Business Admin', icon: Shield, theme: 'hover:text-amber-600 text-slate-600' }
            ].filter(role => role.id === currentUserRole).map(role => {
              const Icon = role.icon;
              const isActive = activeRole === role.id;
              return (
                <button
                  key={role.id}
                  id={`role-btn-${role.id}`}
                  onClick={() => {
                    setActiveRole(role.id as any);
                    handleStateUpdate();
                  }}
                  className="px-4 py-2 text-xs font-bold rounded-lg flex items-center gap-2 transition bg-white text-slate-900 border border-slate-200/50 shadow-sm font-extrabold"
                  role="tab"
                  aria-selected={isActive}
                >
                  <Icon className="w-4 h-4 text-indigo-600" />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </div>

          {/* ACTIVE UTILITY CONTROLS & LOGOUT */}
          <div className="flex items-center space-x-3 text-xs flex-wrap">
            <span className="hidden md:flex bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold px-3 py-1.5 rounded-full items-center gap-1.5 uppercase text-[9px] tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Playground Live
            </span>

            <div className="bg-slate-50 border border-slate-200 py-1 px-2.5 rounded-lg flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 text-[10px] font-black uppercase">
                {currentUserName.charAt(0) || 'U'}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[8px] text-slate-400 font-bold uppercase leading-none">Security User</p>
                <p className="text-[11px] font-bold text-slate-700 leading-tight">{currentUserName}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-slate-100 font-bold text-slate-600 rounded-lg hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition flex items-center gap-1 text-xs cursor-pointer"
              id="btn-header-logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK BODY */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: PRIMARY MODULE BOARD (2/3 width) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* SUB-TAB SELECTOR */}
            <div className="flex bg-white border border-slate-200 p-1.5 rounded-2xl shadow-2xs gap-2">
              <button
                onClick={() => setActiveTab('booking')}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                  activeTab === 'booking' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
                role="tab"
                aria-selected={activeTab === 'booking'}
              >
                <Calendar className="w-4 h-4" />
                <span>Booking Services & Dashboards</span>
              </button>
              <button
                onClick={() => setActiveTab('community')}
                className={`flex-1 py-3 text-xs font-black rounded-xl transition flex items-center justify-center gap-2 cursor-pointer relative ${
                  activeTab === 'community' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                }`}
                role="tab"
                aria-selected={activeTab === 'community'}
              >
                <Sparkles className={`w-4 h-4 ${activeTab === 'community' ? 'text-amber-300' : 'text-amber-500'}`} />
                <span>Pet Community Board</span>
                <span className="absolute -top-1 -right-1 bg-indigo-500 text-white font-black text-[8px] px-2 py-0.5 rounded-full uppercase tracking-wider animate-bounce">
                  New
                </span>
              </button>
            </div>

            {/* MODULE PORTALS */}
            {activeTab === 'booking' ? (
              <>
                {activeRole === 'customer' && (
                  <CustomerBooking 
                    onStateUpdate={handleStateUpdate}
                    activeBookingId={activeBookingId}
                    setActiveBookingId={setActiveBookingId}
                  />
                )}

                {activeRole === 'provider' && (
                  <ProviderDashboard 
                    onStateUpdate={handleStateUpdate}
                  />
                )}

                {activeRole === 'admin' && (
                  <AdminDashboard 
                    onStateUpdate={handleStateUpdate}
                  />
                )}
              </>
            ) : (
              <CommunityBoard 
                currentUserName={currentUserName}
                currentUserEmail={currentUserEmail}
              />
            )}

          </div>

          {/* RIGHT COLUMN: UNIVERSAL LIVE SIMULATION CHANNELS (1/3 width) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Live active configuration indicators */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="text-amber-500 w-4 h-4" />
                Playground Simulation Tips
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                You are currently logged in as a <strong>{currentUserRole === 'customer' ? 'Pet Owner / Client' : currentUserRole === 'provider' ? 'Service Provider' : 'System Admin'}</strong>.
              </p>
              
              {currentUserRole === 'customer' && (
                <div className="space-y-3.5 text-xs text-slate-700 font-medium">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 font-bold text-[10px]">1</div>
                    <p>Click on <strong>Configure New Booking</strong> near the greeting section to open the 11-step interactive scheduler wizard.</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 font-bold text-[10px]">2</div>
                    <p>Register your pets, select packages in Indian Rupees (₹), dates, and book with top certified caretakers.</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 font-bold text-[10px]">3</div>
                    <p>View, manage live bookings state, download invoices, request cancellations or schedule reschedules on-the-fly!</p>
                  </div>
                </div>
              )}

              {currentUserRole === 'provider' && (
                <div className="space-y-3.5 text-xs text-slate-700 font-medium">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-[10px]">1</div>
                    <p>Review real-time incoming booking tickets requested from client profiles.</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 font-bold text-[10px]">2</div>
                    <p>Toggle <strong>Automatic Approval</strong> mode settings or set calendar block dates to verify automated double-booking prevention.</p>
                  </div>
                </div>
              )}

              {currentUserRole === 'admin' && (
                <div className="space-y-3.5 text-xs text-slate-700 font-medium">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 font-bold text-[10px]">1</div>
                    <p>View consolidated live financial summary metrics calculated in Rupees (₹).</p>
                  </div>
                  <div className="flex gap-2.5 items-start">
                    <div className="w-5 h-5 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 font-bold text-[10px]">2</div>
                    <p>Utilize full backup database downloads and execute admin-override action commands.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Simulated interactive notification log widget */}
            <NotificationCenter tick={dbTick} />
          </div>

        </div>
      </main>

      {/* COMPACT FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 text-center text-xs mt-12">
        <div className="max-w-7xl mx-auto px-6 space-y-1">
          <p>© 2026 Paws & Claws Centralized Booking Platform. Built strictly secure, highly accessible.</p>
          <p className="text-slate-600 font-mono text-[10px]">Tables persistent locally: bookings, booking_services, booking_slots, provider_availability, provider_calendar, reschedules, cancellations, payments.</p>
        </div>
      </footer>
    </div>
  );
}
