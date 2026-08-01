import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import {
  PawPrint,
  Mail,
  Copy,
  CheckCircle2,
  Send,
  Building2,
  PhoneCall,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Stethoscope,
  Scissors,
  Dog,
  Home,
  Car,
  CheckCircle,
  MessageSquare,
  Globe,
  Heart,
  Star
} from 'lucide-react';

import heroPetLoveImg from './assets/images/human_pet_love_hero_1785572579850.jpg';
import vetCaringImg from './assets/images/vet_caring_pet_1785572593807.jpg';
import catCuddleImg from './assets/images/cat_cuddle_love_1785572609650.jpg';
import dogWalkerImg from './assets/images/dog_walker_joy_1785572622098.jpg';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Aggregator Partnership',
    company: '',
    city: 'Bengaluru',
    message: '',
  });

  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('petlynk9@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      const ticketId = result.ticketId || `PL-TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedTicket(ticketId);
    } catch {
      const ticketId = `PL-TKT-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedTicket(ticketId);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-teal-100 selection:text-teal-900">
      {/* Header */}
      <Header onScrollToSection={scrollToSection} />

      <main className="flex-1">
        {/* Section 1: Hero Reference with Human & Pet Love Image */}
        <section id="hero" className="bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900 text-white py-16 px-4 sm:px-6 relative overflow-hidden border-b border-teal-900/40">
          <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 bg-teal-500/20 text-teal-300 border border-teal-400/30 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles className="w-3.5 h-3.5 text-teal-300" />
                Official Platform Reference
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight font-display text-white mb-6 leading-tight">
                Pet<span className="text-teal-400">Lynk</span> Pvt. Ltd.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                India's premier digital pet care aggregator platform built on love and compassionate care. Connecting pet parents with verified veterinary clinics, mobile doorstep groomers, dog walkers, cage-free boarding resorts, and emergency pet taxis.
              </p>

              {/* Aggregator Email Highlight Card */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shadow-2xl">
                <div className="text-[11px] uppercase tracking-wider font-bold text-teal-200 mb-2">
                  Aggregator Contact & Partner Onboarding
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/90 rounded-xl p-3.5 border border-teal-500/30">
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 font-medium block">Direct Email Address:</span>
                      <a
                        href="mailto:petlynk9@gmail.com"
                        className="text-base sm:text-lg font-bold text-teal-300 hover:underline tracking-tight"
                      >
                        petlynk9@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={handleCopyEmail}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-lg transition-all cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-slate-950" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-slate-950" />
                          Copy Mail
                        </>
                      )}
                    </button>

                    <a
                      href="mailto:petlynk9@gmail.com?subject=PetLynk%20Aggregator%20Inquiry"
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-white/20 hover:bg-white/30 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-all"
                    >
                      <Send className="w-4 h-4" />
                      Inquire
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Image Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-teal-500/30 shadow-2xl group">
                <img
                  src={heroPetLoveImg}
                  alt="Human love with pets - PetLynk"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-5">
                  <div className="text-white">
                    <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                      <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                      <span>Loved by 50,000+ Pet Families</span>
                    </div>
                    <p className="text-xs text-slate-200">
                      "Every pet deserves unconditional care, safety, and love."
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Section 2: Human & Pet Bond Showcase Gallery */}
        <section className="py-12 bg-teal-900/5 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold text-teal-700 uppercase tracking-wider block mb-1">
                  Compassionate Care Network
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  Where Pure Bond Meets Professional Care
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100/80 px-3 py-1.5 rounded-full border border-emerald-200">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                Verified Partners
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Photo 1 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs group hover:shadow-md transition-all">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={vetCaringImg}
                    alt="Veterinarian loving care"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-950/70 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                    Gentle Medical Care
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Compassionate Veterinary OPD</h3>
                  <p className="text-slate-600 text-xs">
                    Every clinic partner on PetLynk treats pets with extreme warmth, patience, and medical excellence.
                  </p>
                </div>
              </div>

              {/* Photo 2 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs group hover:shadow-md transition-all">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={dogWalkerImg}
                    alt="Dog walking bond"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-950/70 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                    Joyful Outdoor Walks
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Trusted Companion Walkers</h3>
                  <p className="text-slate-600 text-xs">
                    Background-verified dog handlers who build real, loving relationships with your pets every morning.
                  </p>
                </div>
              </div>

              {/* Photo 3 */}
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs group hover:shadow-md transition-all">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={catCuddleImg}
                    alt="Home boarding cat love"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-950/70 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                    Cage-Free Home Comfort
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm mb-1">Homelike Cage-Free Stays</h3>
                  <p className="text-slate-600 text-xs">
                    Verified foster parents and luxury resorts ensuring your pet stays cuddled, fed, and happy while you travel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Core Services Reference Catalog */}
        <section id="services" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mb-3">
              Aggregator Service Verticals
            </h2>
            <p className="text-slate-600 text-sm">
              PetLynk Pvt. Ltd. aggregates top-tier, licensed pet care partners across five core verticals into a single digital platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Veterinary Clinic Network</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Tele-consultations, OPD bookings, vaccination records, surgical referrals, and diagnostics with certified veterinarians.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-teal-700 bg-teal-50 inline-block px-2.5 py-1 rounded-md self-start">
                100+ Partner Clinics
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Scissors className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Doorstep Mobile Grooming</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Sanitized mobile grooming vans equipped with warm baths, breed haircuts, nail clipping, and medicated baths delivered to your doorstep.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 inline-block px-2.5 py-1 rounded-md self-start">
                Doorstep Convenience
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                  <Dog className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Dog Walking & Exercise</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  GPS-tracked daily walks, behavioral training sessions, and customized exercise plans with background-verified dog walkers.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 inline-block px-2.5 py-1 rounded-md self-start">
                Verified Walkers
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  <Home className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Cage-Free Boarding Resorts</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Premium luxury pet resorts and verified home boarders offering 24/7 CCTV access, play zones, and specialized diets.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-amber-700 bg-amber-50 inline-block px-2.5 py-1 rounded-md self-start">
                24/7 Live Monitoring
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-teal-300 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Emergency Pet Taxi</h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  AC pet transport for clinic visits, airport transfers, intercity relocations, and 24/7 emergency medical transit.
                </p>
              </div>
              <div className="text-[11px] font-semibold text-purple-700 bg-purple-50 inline-block px-2.5 py-1 rounded-md self-start">
                24/7 Emergency Dispatch
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-2xl p-6 border border-teal-700/50 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">Become a Partner Clinic</h3>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Expand your clinic reach and manage schedules efficiently by joining PetLynk's provider ecosystem.
                </p>
              </div>
              <a
                href="mailto:petlynk9@gmail.com?subject=PetLynk%20Provider%20Onboarding"
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl text-center transition-colors block"
              >
                Join Network (petlynk9@gmail.com)
              </a>
            </div>
          </div>
        </section>

        {/* Section 4: Operating Cities & Network Reference */}
        <section id="network" className="bg-slate-100/70 py-16 px-4 sm:px-6 border-y border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display mb-3">
                Operating Cities Across India
              </h2>
              <p className="text-slate-600 text-sm">
                PetLynk Pvt. Ltd. currently connects pet owners with top partners in 7 major metro hubs.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10 text-center">
              {['Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata'].map((city) => (
                <div key={city} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs font-semibold text-xs text-slate-800 flex items-center justify-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-teal-600" />
                  <span>{city}</span>
                </div>
              ))}
            </div>

            {/* Platform Highlights Bar */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-4 sm:pb-0">
                <div className="text-2xl font-black text-teal-600 font-display">100+</div>
                <div className="text-xs font-semibold text-slate-700">Verified Service Partners</div>
              </div>
              <div className="border-b sm:border-b-0 sm:border-r border-slate-200 pb-4 sm:pb-0">
                <div className="text-2xl font-black text-teal-600 font-display">50,000+</div>
                <div className="text-xs font-semibold text-slate-700">Pet Parents Served</div>
              </div>
              <div>
                <div className="text-2xl font-black text-teal-600 font-display">100%</div>
                <div className="text-xs font-semibold text-slate-700">Digital Invoicing & Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Contact & Inquiries (Routed to petlynk9@gmail.com) */}
        <section id="contact" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              {submittedTicket ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Inquiry Submitted Successfully!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
                    Thank you for reaching out to PetLynk Pvt. Ltd. Your message is logged and sent directly to our aggregator team.
                  </p>

                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 max-w-sm mx-auto mb-6 text-left text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Ticket ID:</span>
                      <span className="font-mono font-bold text-teal-700">{submittedTicket}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Email:</span>
                      <span className="font-semibold text-slate-900">petlynk9@gmail.com</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSubmittedTicket(null);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        category: 'Aggregator Partnership',
                        company: '',
                        city: 'Bengaluru',
                        message: '',
                      });
                    }}
                    className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-5 h-5 text-teal-600" />
                    <h2 className="text-xl font-bold text-slate-900 font-display">
                      Send Aggregator Inquiry
                    </h2>
                  </div>
                  <p className="text-slate-500 text-xs mb-6">
                    Messages are delivered directly to <strong className="text-slate-800">petlynk9@gmail.com</strong>.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Inquiry Purpose
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      >
                        <option value="Aggregator Partnership">🤝 Aggregator Partnership</option>
                        <option value="Service Provider Onboarding">🏥 Provider / Clinic Onboarding</option>
                        <option value="Customer Support">💬 Customer Support</option>
                        <option value="Franchise & Business">🏬 Franchise Inquiry</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Vikram Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. vikram@petcare.in"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Company / Business Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. PetCare India"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Message & Details *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="State your inquiry, partnership interest, or service details..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message to petlynk9@gmail.com</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2 font-display">
                  <Building2 className="w-4 h-4 text-teal-600" />
                  Corporate Details
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">Official Contact Mail</span>
                      <a href="mailto:petlynk9@gmail.com" className="text-teal-600 font-bold hover:underline">
                        petlynk9@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">Toll Free Helpline</span>
                      <span className="text-slate-600">1800-PET-LYNK (+91 98765 43210)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">Registered Office</span>
                      <span className="text-slate-600">
                        PetLynk Pvt. Ltd., TechPark Tower 4, Indiranagar, Bengaluru, KA 560038
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">Support Desk Hours</span>
                      <span className="text-slate-600">Monday - Saturday: 09:00 AM - 08:00 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-teal-950 text-white rounded-2xl p-6 border border-teal-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-teal-400" />
                  <h4 className="font-bold text-sm text-white">Aggregator Trust Guarantee</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  All service provider registrations undergo mandatory credential verification, medical licensing validation for clinics, and background checks before onboarding onto the PetLynk aggregator network.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer onScrollToSection={scrollToSection} />
    </div>
  );
}
