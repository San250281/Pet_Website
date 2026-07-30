import React, { useState } from 'react';
import { 
  Smartphone, 
  Home, 
  Calendar, 
  MapPin, 
  CreditCard, 
  Heart, 
  ShieldCheck, 
  Activity, 
  Sparkles, 
  CheckCircle2, 
  QrCode, 
  Bell
} from 'lucide-react';

export const MobileAppPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Home' | 'Booking' | 'Tracking' | 'Payments' | 'Community' | 'Health Records'>('Home');

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAFAFA] via-orange-50/20 to-[#FAFAFA] dark:from-[#0b0f19] dark:via-[#131b2e] dark:to-[#0b0f19] transition-colors relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/40 text-[#FF6B35] text-xs font-bold uppercase tracking-wider mb-3">
            <Smartphone className="w-3.5 h-3.5" /> Experience Petlynk iOS & Android App
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white font-heading">
            Your Pet's Entire World in Your Pocket
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Click on the tabs below to preview real-time mobile app features powered by Petlynk.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {(['Home', 'Booking', 'Tracking', 'Payments', 'Community', 'Health Records'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer border ${
                activeTab === tab
                  ? 'bg-[#FF6B35] text-white border-[#FF6B35] shadow-lg shadow-[#FF6B35]/25 scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab === 'Home' && '🏠 Home'}
              {tab === 'Booking' && '📅 Live Booking'}
              {tab === 'Tracking' && '📍 GPS Live Track'}
              {tab === 'Payments' && '⚡ UPI & Payments'}
              {tab === 'Community' && '❤️ Social Feed'}
              {tab === 'Health Records' && '💉 Vaccine Vault'}
            </button>
          ))}
        </div>

        {/* 3D Glassmorphic Mobile Phone Mockup */}
        <div className="relative max-w-sm mx-auto">
          
          {/* Phone Shell */}
          <div className="relative mx-auto border-[10px] border-gray-900 dark:border-gray-700 rounded-[50px] shadow-2xl overflow-hidden bg-slate-900 w-[310px] sm:w-[340px] h-[600px] flex flex-col justify-between">
            
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-gray-900 rounded-b-2xl z-50 flex items-center justify-center">
              <div className="w-12 h-1 bg-gray-700 rounded-full"></div>
            </div>

            {/* Screen Content Area */}
            <div className="p-4 pt-7 flex-1 bg-[#FAFAFA] dark:bg-gray-950 text-gray-900 dark:text-white overflow-y-auto no-scrollbar font-sans">
              
              {/* Screen Top Status Bar */}
              <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold mb-3">
                <span>9:41 AM</span>
                <div className="flex items-center gap-1">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* DYNAMIC SCREEN CONTENT BASED ON TAB */}
              {activeTab === 'Home' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400">Welcome back 👋</span>
                      <h4 className="text-sm font-bold font-heading">Aarav & Milo</h4>
                    </div>
                    <div className="p-1.5 rounded-full bg-orange-100 text-[#FF6B35]">
                      <Bell className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#FF6B35] to-[#FF885B] text-white p-3.5 rounded-2xl shadow-md">
                    <div className="text-[10px] uppercase font-bold opacity-80">Next Appointment</div>
                    <div className="text-xs font-bold mt-1">Full Grooming Spa @ 4:00 PM</div>
                    <div className="text-[10px] opacity-90 mt-0.5">With Pawsome Haven • Indiranagar</div>
                  </div>

                  <div className="text-xs font-bold">Quick Verticals</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { title: 'Grooming', icon: '🐶' },
                      { title: 'Vet Call', icon: '🩺' },
                      { title: 'Walker', icon: '🚶' },
                      { title: 'Boarding', icon: '🏠' },
                      { title: 'Pet Cafe', icon: '☕' },
                      { title: 'Vault', icon: '💉' },
                    ].map((item, i) => (
                      <div key={i} className="p-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-center">
                        <div className="text-lg">{item.icon}</div>
                        <div className="text-[10px] font-bold mt-0.5">{item.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Booking' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#FF6B35]">Active Reservations</div>
                  <div className="p-3 bg-white dark:bg-gray-900 rounded-2xl border border-[#FF6B35]/30 space-y-1">
                    <div className="text-xs font-bold text-gray-900 dark:text-white">Full Body Spa Grooming</div>
                    <div className="text-[10px] text-emerald-600 font-semibold">Confirmed • Doorstep Van Arriving</div>
                    <div className="text-[10px] text-gray-400">Today, 04:00 PM • ₹1,299 Paid</div>
                  </div>
                </div>
              )}

              {activeTab === 'Tracking' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#3BB273] flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5" /> Live Satellite GPS Tracking
                  </div>
                  <div className="h-40 rounded-2xl bg-slate-200 dark:bg-slate-800 relative flex items-center justify-center text-center p-3">
                    <div className="text-xs font-bold text-[#3BB273]">
                      📍 Dog Walk in Progress<br/>
                      <span className="text-[10px] text-gray-500 font-normal">Pawsome Walker Vikram (HSR Layout)</span>
                    </div>
                  </div>
                  <div className="text-[10px] font-bold bg-emerald-50 text-[#3BB273] p-2 rounded-xl">
                    Walked: 1.8 km • Pace: 4.2 km/h • Hydrated ✓
                  </div>
                </div>
              )}

              {activeTab === 'Payments' && (
                <div className="space-y-3">
                  <div className="text-xs font-bold text-[#6C63FF]">UPI & Wallet Transactions</div>
                  <div className="p-3 bg-white dark:bg-gray-900 rounded-2xl border space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>UPI GPay Payment</span>
                      <span className="text-[#3BB273]">-₹1,299</span>
                    </div>
                    <div className="text-[10px] text-gray-400">Ref: PLYNK-781920 • 256-Bit SSL Secured</div>
                  </div>
                </div>
              )}

              {activeTab === 'Community' && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-rose-500">Pet Parents Social Stream</div>
                  <div className="p-2.5 bg-white dark:bg-gray-900 rounded-xl border text-[10px] space-y-1">
                    <div className="font-bold">Priya & Milo (Retriever)</div>
                    <div>Milo loves his hydrotherapy session! 🐾</div>
                  </div>
                </div>
              )}

              {activeTab === 'Health Records' && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[#3BB273]">Digital Vaccination Passport</div>
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-[10px] space-y-1">
                    <div className="font-bold text-[#3BB273]">Rabies Booster: Up to Date ✓</div>
                    <div className="text-gray-500">Next due: Nov 2026</div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Glass Navigation Bar inside Phone */}
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md py-2.5 px-4 border-t border-gray-200 dark:border-gray-800 flex justify-around items-center text-gray-500 text-[10px]">
              <button onClick={() => setActiveTab('Home')} className={activeTab === 'Home' ? 'text-[#FF6B35] font-bold' : ''}>
                <Home className="w-4 h-4 mx-auto" />
              </button>
              <button onClick={() => setActiveTab('Booking')} className={activeTab === 'Booking' ? 'text-[#FF6B35] font-bold' : ''}>
                <Calendar className="w-4 h-4 mx-auto" />
              </button>
              <button onClick={() => setActiveTab('Tracking')} className={activeTab === 'Tracking' ? 'text-[#FF6B35] font-bold' : ''}>
                <MapPin className="w-4 h-4 mx-auto" />
              </button>
              <button onClick={() => setActiveTab('Health Records')} className={activeTab === 'Health Records' ? 'text-[#FF6B35] font-bold' : ''}>
                <ShieldCheck className="w-4 h-4 mx-auto" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
