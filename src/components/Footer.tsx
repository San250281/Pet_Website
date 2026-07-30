import React, { useState } from 'react';
import { Heart, Send, Sparkles, MapPin, Phone, Mail } from 'lucide-react';
import { INDIAN_CITIES } from '../data/mockData';

export const Footer: React.FC<{ onOpenBooking: () => void }> = ({ onOpenBooking }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-12 transition-colors border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#FF6B35] flex items-center justify-center text-white shadow-md">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight font-heading text-white">
                Petlynk
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              India's premier all-in-one digital pet care platform. Connecting pet parents with verified groomers, boarding resorts, walkers, veterinarians, and pet-friendly cafes.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="text-xs text-gray-400 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FF6B35]" /> Bengaluru • Mumbai • Delhi NCR
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Services</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">Doorstep Grooming</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">Luxury Boarding</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">GPS Dog Walking</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">24/7 Vet Video Call</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">Behavioral Training</button></li>
              <li><button onClick={onOpenBooking} className="hover:text-[#FF6B35]">Pet Insurance Cover</button></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Careers (We're Hiring!)</a></li>
              <li><a href="#" className="hover:text-white">Partner Provider Program</a></li>
              <li><a href="#" className="hover:text-white">Pet Friendly Cafe Directory</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Stay Updated</h4>
            <p className="text-xs text-gray-400">
              Subscribe for pet health tips, seasonal discounts, and adoption events.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3.5 py-2.5 text-xs bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-hidden focus:border-[#FF6B35]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#FF6B35] hover:bg-[#e05825] text-white text-xs font-bold py-2.5 rounded-xl cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <p className="text-xs font-bold text-[#3BB273]">✓ Subscribed to Petlynk Pawsletter!</p>
            )}
          </div>

        </div>

        {/* City Directory */}
        <div className="pt-8 pb-8 border-b border-gray-800 text-xs">
          <span className="font-bold text-white block mb-2">Pet Care Across Major Indian Cities:</span>
          <div className="flex flex-wrap gap-2 text-gray-400 text-[11px]">
            {INDIAN_CITIES.map(c => (
              <span key={c} className="hover:text-white cursor-pointer">{c} Pet Care •</span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Petlynk Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">YouTube</a>
            <a href="#" className="hover:text-white">Twitter</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
