import React, { useState } from 'react';
import { PawPrint, Mail, Phone, Copy, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onScrollToSection }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('petlynk9@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-teal-500/30 text-teal-100 font-semibold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider border border-teal-400/30">
              Aggregator Platform
            </span>
            <span className="hidden sm:inline">PetLynk Pvt. Ltd. Official Partner Network:</span>
            <span className="font-bold text-emerald-200">petlynk9@gmail.com</span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <button
              onClick={() => onScrollToSection('contact')}
              className="underline hover:text-emerald-200 transition-colors flex items-center gap-1 font-medium cursor-pointer"
            >
              <Mail className="w-3 h-3" />
              Contact Aggregator
            </button>
            <span className="opacity-40">|</span>
            <span className="hidden md:inline text-teal-100 flex items-center gap-1">
              <Phone className="w-3 h-3" /> 1800-PET-LYNK (+91 98765 43210)
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Identity */}
          <div
            onClick={() => onScrollToSection('hero')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <PawPrint className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-slate-900 font-display">
                  Pet<span className="text-teal-600">Lynk</span>
                </span>
                <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-1.5 py-0.5 rounded border border-teal-200">
                  PVT LTD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Integrated Pet Care Ecosystem Reference
              </p>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600">
            <button onClick={() => onScrollToSection('hero')} className="hover:text-teal-700 transition-colors cursor-pointer">
              About PetLynk
            </button>
            <button onClick={() => onScrollToSection('services')} className="hover:text-teal-700 transition-colors cursor-pointer">
              Core Services
            </button>
            <button onClick={() => onScrollToSection('network')} className="hover:text-teal-700 transition-colors cursor-pointer">
              Cities Covered
            </button>
            <button onClick={() => onScrollToSection('contact')} className="hover:text-teal-700 transition-colors cursor-pointer">
              Partner & Contact
            </button>
          </div>

          {/* Email Quick Action */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-3 py-2 rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied Mail</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-500" />
                  <span className="hidden sm:inline">petlynk9@gmail.com</span>
                  <span className="sm:hidden">Email</span>
                </>
              )}
            </button>

            <button
              onClick={() => onScrollToSection('contact')}
              className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              Inquire
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

