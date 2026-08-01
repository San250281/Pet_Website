import React from 'react';
import { PawPrint, Mail, Phone, MapPin, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToSection }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800/80">
          {/* Col 1: Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center text-white">
                <PawPrint className="w-5 h-5" />
              </div>
              <span className="text-lg font-black text-white tracking-tight font-display">
                Pet<span className="text-teal-400">Lynk</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              PetLynk Pvt. Ltd. is India's premier integrated pet care aggregator platform. Connecting pet parents with verified vets, groomers, dog walkers, pet boarding resorts, and pet taxis.
            </p>
            <div className="flex items-center gap-1.5 text-teal-400 font-semibold text-[11px]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Verified Partners • Secure Payments</span>
            </div>
          </div>

          {/* Col 2: Aggregator Contact Email Highlight */}
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Aggregator Contact Desk
            </h4>
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-2">
              <span className="text-[10px] text-slate-400 block font-medium">Official Partner Email:</span>
              <a
                href="mailto:petlynk9@gmail.com"
                className="text-teal-300 font-bold hover:underline text-sm block"
              >
                petlynk9@gmail.com
              </a>
              <p className="text-[10px] text-slate-400">
                For clinic API integration, aggregator onboarding, franchise, and corporate partnerships.
              </p>
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Reference Links
            </h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>
                <button onClick={() => onScrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">
                  About PetLynk Pvt. Ltd.
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                  Core Services & Verticals
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('network')} className="hover:text-white transition-colors cursor-pointer">
                  Operating Cities in India
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('contact')} className="hover:text-white transition-colors font-bold text-teal-400 cursor-pointer">
                  Contact Aggregator Desk (petlynk9@gmail.com)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Offices */}
          <div className="space-y-2">
            <h4 className="text-white font-bold uppercase tracking-wider text-[11px]">
              Corporate Offices
            </h4>
            <div className="space-y-2 text-[11px] text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                <span>Indiranagar, Bengaluru, KA 560038</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>1800-PET-LYNK (+91 98765 43210)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
          <span>© 2026 PetLynk Pvt. Ltd. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for Indian Pet Parents & Aggregators
          </span>
        </div>
      </div>
    </footer>
  );
};

