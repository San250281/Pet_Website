import React, { useState } from 'react';
import { 
  Search, 
  Dog, 
  Package, 
  Calendar, 
  Clock, 
  UserCheck, 
  FileText, 
  MapPin, 
  CheckSquare, 
  CreditCard, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Sparkles,
  Zap
} from 'lucide-react';

interface JourneyStep {
  number: number;
  title: string;
  icon: React.ReactNode;
  desc: string;
  highlight: string;
}

export const BookingJourneyTimeline: React.FC<{ onStartBooking: () => void }> = ({ onStartBooking }) => {
  const [activeStep, setActiveStep] = useState(1);

  const steps: JourneyStep[] = [
    { number: 1, title: 'Discover Service', icon: <Search className="w-5 h-5" />, desc: 'Browse 9 specialized pet verticals from doorstep grooming to 24/7 video vets.', highlight: 'Smart AI filters by pet species & city' },
    { number: 2, title: 'Choose Pet', icon: <Dog className="w-5 h-5" />, desc: 'Select your registered pet profile or add a new fur-baby with weight & breed.', highlight: 'Syncs health history automatically' },
    { number: 3, title: 'Select Package', icon: <Package className="w-5 h-5" />, desc: 'Choose between Essential, Premium, or Custom Spa/Health packages in ₹ INR.', highlight: 'Transparent pricing with no hidden fees' },
    { number: 4, title: 'Pick Date', icon: <Calendar className="w-5 h-5" />, desc: 'Select any date from today up to 30 days in advance.', highlight: 'Real-time calendar availability' },
    { number: 5, title: 'Choose Time Slot', icon: <Clock className="w-5 h-5" />, desc: 'Pick morning, afternoon or evening 30-minute precise slots.', highlight: 'Zero waiting time guaranteed' },
    { number: 6, title: 'Select Provider', icon: <UserCheck className="w-5 h-5" />, desc: 'Filter background-checked top professionals by rating, distance & experience.', highlight: '100% ID & Police Verified' },
    { number: 7, title: 'Add Special Notes', icon: <FileText className="w-5 h-5" />, desc: 'Specify pet temperament, allergy warnings, or dietary instructions.', highlight: 'Customized care for anxious pets' },
    { number: 8, title: 'Enter Address', icon: <MapPin className="w-5 h-5" />, desc: 'Choose saved home address or pinpoint exact location on live map.', highlight: 'Doorstep service available' },
    { number: 9, title: 'Review Booking', icon: <CheckSquare className="w-5 h-5" />, desc: 'Double-check summary and apply instant promo coupons like PETLYNK100.', highlight: 'Up to ₹300 instant discount' },
    { number: 10, title: 'Secure Payment', icon: <CreditCard className="w-5 h-5" />, desc: 'Pay via UPI, GPay, PhonePe, Cards, NetBanking or Pay-After-Service.', highlight: '256-Bit SSL Encrypted Vault' },
    { number: 11, title: 'Instant Ticket', icon: <CheckCircle2 className="w-5 h-5" />, desc: 'Receive instant WhatsApp confirmation, live GPS link & calendar event.', highlight: 'Guaranteed On-Time Arrival' },
  ];

  const currentObj = steps.find(s => s.number === activeStep) || steps[0];

  return (
    <section id="journey" className="py-20 bg-[#FAFAFA] dark:bg-[#0b0f19] border-y border-gray-200/80 dark:border-gray-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 dark:bg-orange-950/40 text-[#FF6B35] text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" /> Fast 11-Step Seamless Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white font-heading">
            How Petlynk Works in Under 2 Minutes
          </h2>
          <p className="mt-3 text-base text-gray-600 dark:text-gray-400">
            Click through our transparent booking journey designed for speed, clarity, and peace of mind.
          </p>
        </div>

        {/* Horizontal Scrollable Step Bar */}
        <div className="relative mb-12">
          {/* Connecting Line background */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0 hidden md:block"></div>
          
          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar relative z-10 px-2">
            {steps.map((s) => {
              const isActive = s.number === activeStep;
              const isPast = s.number < activeStep;

              return (
                <button
                  key={s.number}
                  onClick={() => setActiveStep(s.number)}
                  className={`flex flex-col items-center min-w-[100px] sm:min-w-[110px] p-2.5 rounded-2xl transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-white dark:bg-gray-800 border-[#FF6B35] text-[#FF6B35] shadow-lg ring-2 ring-[#FF6B35]/20 scale-105'
                      : isPast
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-[#3BB273]'
                      : 'bg-white/80 dark:bg-gray-900/80 border-gray-200 dark:border-gray-800 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs mb-1.5 ${
                    isActive
                      ? 'bg-[#FF6B35] text-white shadow-md'
                      : isPast
                      ? 'bg-[#3BB273] text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                  }`}>
                    {s.number}
                  </div>
                  <span className="text-[11px] font-bold text-center truncate max-w-[95px] leading-tight">
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Preview Card */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 sm:p-10 border border-gray-200/80 dark:border-gray-800 shadow-xl max-w-3xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#FF6B35]/10 to-[#3BB273]/10 rounded-bl-full pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#FF6B35]/15 text-[#FF6B35] flex items-center justify-center shrink-0">
              {currentObj.icon}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold text-[#FF6B35] bg-orange-50 dark:bg-orange-950/40 px-2.5 py-0.5 rounded-full">
                  Step {currentObj.number} of 11
                </span>
                <span className="text-xs font-semibold text-[#3BB273] bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full">
                  {currentObj.highlight}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
                {currentObj.title}
              </h3>
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
            {currentObj.desc}
          </p>

          {/* Controller Navigation Bar */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setActiveStep(prev => Math.max(1, prev - 1))}
              disabled={activeStep === 1}
              className="flex items-center gap-1.5 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-[#FF6B35] disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Step
            </button>

            <span className="text-xs font-bold text-gray-400">
              {activeStep} / 11
            </span>

            {activeStep < 11 ? (
              <button
                onClick={() => setActiveStep(prev => Math.min(11, prev + 1))}
                className="flex items-center gap-1.5 bg-[#FF6B35] text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md cursor-pointer hover:bg-[#e05825]"
              >
                <span>Next Step</span> <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onStartBooking}
                className="flex items-center gap-1.5 bg-[#3BB273] text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-md cursor-pointer hover:bg-[#329862]"
              >
                <Sparkles className="w-4 h-4" /> Launch Live Booking
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
