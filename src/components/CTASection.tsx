import React from 'react';
import { Calendar, ShieldCheck, Smartphone, Sparkles, ArrowRight } from 'lucide-react';

interface CTASectionProps {
  onOpenBooking: () => void;
  onOpenProviderOnboarding: () => void;
  onOpenLogin: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({
  onOpenBooking,
  onOpenProviderOnboarding,
  onOpenLogin,
}) => {
  return (
    <section className="py-20 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-gradient-to-r from-[#FF6B35] via-[#FF885B] to-[#3BB273] rounded-3xl p-8 sm:p-16 text-white shadow-2xl relative overflow-hidden text-center sm:text-left flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-yellow-200" /> Start in Under 2 Minutes
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
              Ready to Give Your Pet the Best Care?
            </h2>
            <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed">
              Join 50,000+ happy pet parents across India. Access verified groomers, vets, walkers, pet cafes, and cloud health records.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenBooking}
              className="bg-white hover:bg-gray-50 text-[#FF6B35] text-sm font-extrabold px-8 py-4 rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-102"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Service Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenProviderOnboarding}
              className="bg-black/20 hover:bg-black/30 backdrop-blur-md text-white border border-white/40 text-sm font-bold px-7 py-3.5 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
              <span>Become a Provider</span>
            </button>

            <button
              onClick={onOpenLogin}
              className="text-xs text-white/90 hover:text-white underline cursor-pointer text-center pt-1"
            >
              Download Mobile App (iOS / Android)
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
