import React, { useState } from 'react';
import { 
  Heart, Calendar, Shield, Mail, Lock, Sparkles, User, ArrowRight, CheckCircle, Smartphone, AlertCircle
} from 'lucide-react';

interface LoginGateProps {
  onLoginSuccess: (email: string, name: string, role: 'customer' | 'provider' | 'admin') => void;
}

export default function LoginGate({ onLoginSuccess }: LoginGateProps) {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  
  // Sign In inputs
  const [emailInput, setEmailInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  
  // Sign Up inputs
  const [signUpName, setSignUpName] = useState<string>('');
  const [signUpEmail, setSignUpEmail] = useState<string>('');
  const [signUpPassword, setSignUpPassword] = useState<string>('');
  const [signUpRole, setSignUpRole] = useState<'customer' | 'provider' | 'admin'>('customer');

  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isSuccessAnimated, setIsSuccessAnimated] = useState<boolean>(false);

  // Quick Login Profiles setup
  const QUICK_PROFILES = [
    {
      email: 'client@paws.com',
      password: 'password',
      name: 'Simulated Client',
      role: 'customer' as const,
      label: 'Pet Parent client',
      icon: Heart,
      desc: 'Book grooming, sits & walking schedules',
      color: 'bg-indigo-50 border-indigo-100 hover:border-indigo-400 text-indigo-700'
    },
    {
      email: 'dr.sarah@paws.com',
      password: 'password',
      name: 'Dr. Sarah Jenkins',
      role: 'provider' as const,
      label: 'Certified Caregiver',
      icon: Calendar,
      desc: 'Set calendar blocks, manage check-ins',
      color: 'bg-emerald-50 border-emerald-100 hover:border-emerald-400 text-emerald-700'
    },
    {
      email: 'itritugupta@gmail.com',
      password: 'password',
      name: 'Itritu Gupta',
      role: 'admin' as const,
      label: 'System Admin (itritugupta)',
      icon: Shield,
      desc: 'Authorized Admin console observer',
      color: 'bg-amber-50 border-amber-100 hover:border-amber-400 text-amber-700'
    }
  ];

  const AUTHORIZED_ADMINS = ['itritugupta@gmail.com', 'game.rewardyn@gmail.com'];

  const handleQuickLogin = (email: string, pass: string, name: string, role: 'customer' | 'provider' | 'admin') => {
    setEmailInput(email);
    setPasswordInput(pass);
    setErrorMessage('');
    
    // Animate successful simulation flow
    setIsSuccessAnimated(true);
    setTimeout(() => {
      onLoginSuccess(email, name, role);
    }, 800);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!emailInput.trim() || !passwordInput.trim()) {
      setErrorMessage('Please type in your login credentials.');
      return;
    }

    const normalizedEmail = emailInput.trim().toLowerCase();

    // Enforce Admin logic
    let assignedRole: 'customer' | 'provider' | 'admin' = 'customer';
    
    if (AUTHORIZED_ADMINS.includes(normalizedEmail)) {
      assignedRole = 'admin';
    } else {
      // If the email doesn't belong to the whitelist, block any administrative ingress
      if (normalizedEmail.includes('admin')) {
        setErrorMessage('Access Denied: Only itritugupta@gmail.com and game.rewardyn@gmail.com are authorized as admin accounts.');
        return;
      }
    }

    if (assignedRole !== 'admin') {
      if (normalizedEmail.includes('sarah') || normalizedEmail.includes('provider') || normalizedEmail.includes('marcus')) {
        assignedRole = 'provider';
      }
    }

    let assignedName = emailInput.split('@')[0];
    assignedName = assignedName.charAt(0).toUpperCase() + assignedName.slice(1);
    if (normalizedEmail === 'itritugupta@gmail.com') assignedName = 'Itritu Gupta';
    if (normalizedEmail === 'game.rewardyn@gmail.com') assignedName = 'Rewards Admin';

    setIsSuccessAnimated(true);
    setTimeout(() => {
      onLoginSuccess(emailInput, assignedName, assignedRole);
    }, 800);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!signUpName.trim() || !signUpEmail.trim() || !signUpPassword.trim()) {
      setErrorMessage('Please completely fill the registration schema fields.');
      return;
    }

    const normalizedEmail = signUpEmail.trim().toLowerCase();

    // Block non-authorized admin account role registrations
    if (signUpRole === 'admin' && !AUTHORIZED_ADMINS.includes(normalizedEmail)) {
      setErrorMessage('Authorization Error: Only itritugupta@gmail.com and game.rewardyn@gmail.com can register or log in with Admin access.');
      return;
    }

    // Force role upgrade if registering with whitelisted emails
    let actualRole = signUpRole;
    if (AUTHORIZED_ADMINS.includes(normalizedEmail)) {
      actualRole = 'admin';
    }

    setIsSuccessAnimated(true);
    setTimeout(() => {
      onLoginSuccess(signUpEmail, signUpName, actualRole);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 py-12" id="login-portal-form">
      {/* BRAND HEADER */}
      <div className="text-center mb-8 max-w-sm">
        <div className="w-14 h-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg mx-auto mb-4 animate-bounce-slow">
          🐾
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Paws & Claws System Gate</h1>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1.5">
          Secure Multi-Role Access Control Center
        </p>
      </div>

      {/* CORE LOGIN FORM CARD */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden w-full max-w-lg">
        {isSuccessAnimated ? (
          <div className="p-10 text-center space-y-4 animate-pulse">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✓
            </div>
            <h3 className="text-lg font-extrabold text-slate-800">Authenticating Care Agent...</h3>
            <p className="text-xs text-slate-400">Locking secure session variables on local state tables.</p>
          </div>
        ) : (
          <div>
            {/* TABS SELECTOR */}
            <div className="flex border-b border-slate-100">
              <button
                type="button"
                onClick={() => { setActiveTab('signin'); setErrorMessage(''); }}
                className={`flex-1 py-4 text-center text-xs font-bold transition uppercase tracking-wider border-b-2 ${
                  activeTab === 'signin'
                    ? 'border-indigo-600 text-indigo-600 font-black bg-indigo-50/10'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Sign In Credentials
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('signup'); setErrorMessage(''); }}
                className={`flex-1 py-4 text-center text-xs font-bold transition uppercase tracking-wider border-b-2 ${
                  activeTab === 'signup'
                    ? 'border-indigo-600 text-indigo-600 font-black bg-indigo-50/10'
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                Register Account
              </button>
            </div>

            <div className="p-8 space-y-6">
              {errorMessage && (
                <div className="p-4 bg-rose-50 text-rose-800 border border-rose-100 rounded-xl text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* TAB 1: SIGN IN FORM */}
              {activeTab === 'signin' && (
                <form onSubmit={handleSignInSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={e => setEmailInput(e.target.value)}
                        placeholder="client@paws.com, doctor@paws.com, admin@paws.com"
                        className="w-full text-xs pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-indigo-500"
                        id="signin-email-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Passphrase *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={passwordInput}
                        onChange={e => setPasswordInput(e.target.value)}
                        placeholder="••••••••"
                        className="w-full text-xs pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-indigo-500"
                        id="signin-password-input"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl uppercase tracking-wider flex items-center justify-center gap-2 transition"
                    id="btn-submit-signin"
                  >
                    Authorize Active Session <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* TAB 2: SIGN UP FORM */}
              {activeTab === 'signup' && (
                <form onSubmit={handleSignUpSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Full Legal Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={signUpName}
                        onChange={e => setSignUpName(e.target.value)}
                        placeholder="e.g. Ramesh Dev"
                        className="w-full text-xs pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-indigo-500"
                        id="signup-name-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        value={signUpEmail}
                        onChange={e => setSignUpEmail(e.target.value)}
                        placeholder="ramesh@mymail.com"
                        className="w-full text-xs pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-indigo-500"
                        id="signup-email-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Secure Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input
                        type="password"
                        required
                        value={signUpPassword}
                        onChange={e => setSignUpPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full text-xs pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:outline-indigo-500"
                        id="signup-password-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Target Account Platform Role</label>
                    <select
                      value={signUpRole}
                      onChange={e => setSignUpRole(e.target.value as any)}
                      className="w-full text-xs bg-white border border-slate-200 rounded-xl p-3 focus:outline-indigo-500 text-slate-700 font-medium"
                    >
                      <option value="customer">Pet Owner Client (Paws and Walks Booking)</option>
                      <option value="provider">Service Provider (Caregiver Specialist Calendar)</option>
                      <option value="admin">Platform Owner (Business Overseer Analytics)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl uppercase tracking-wider flex items-center justify-center gap-2 transition"
                    id="btn-submit-signup"
                  >
                    Generate Account Credentials <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* SEPARATOR */}
              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 h-0.5 bg-slate-100" />
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest shrink-0">OR QUICK PLAYGROUND LOGIN</span>
                <div className="flex-1 h-0.5 bg-slate-100" />
              </div>

              {/* QUICK CHOOSE ROLES BENTO CONTAINER DISPLAY */}
              <div className="grid grid-cols-1 gap-2.5">
                {QUICK_PROFILES.map(prof => {
                  const Icon = prof.icon;
                  return (
                    <button
                      key={prof.email}
                      type="button"
                      id={`quick-login-${prof.role}`}
                      onClick={() => handleQuickLogin(prof.email, prof.password, prof.name, prof.role)}
                      className={`text-left p-4 rounded-xl border flex items-center justify-between transition cursor-pointer hover:shadow-xs hover:scale-[1.005] ${prof.color}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-[10px] font-black uppercase block tracking-wider">{prof.label}</span>
                          <strong className="text-xs font-bold block text-slate-800">{prof.name}</strong>
                          <span className="text-[10px] text-slate-500 font-medium block mt-0.5 leading-tight">{prof.desc}</span>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold opacity-75 bg-white/90 border border-current px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                        Quick log
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER METRICS INFO */}
      <p className="text-[10px] text-slate-400 leading-normal mt-6 max-w-sm text-center">
        All entries verify and persist simulated transactions strictly local dynamically. Credentials registered under mock sign up are safe and active for current browser contexts.
      </p>
    </div>
  );
}
