import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, 
  Smartphone, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Lock,
  User,
  Sparkles
} from 'lucide-react';

interface MobileLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'provider';
}

export const MobileLoginModal: React.FC<MobileLoginModalProps> = ({ isOpen, onClose, mode }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpValue, setOtpValue] = useState(['', '', '', '']);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 10) return;
    setOtpStep(true);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 dark:border-gray-800">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isLoggedIn ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-2xl bg-orange-100 dark:bg-orange-950/40 text-[#FF6B35]">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white font-heading">
                  {mode === 'login' ? 'Mobile Login & Sign Up' : 'Become a Petlynk Provider'}
                </h3>
                <p className="text-xs text-gray-500">
                  {mode === 'login' ? 'Enter your 10-digit mobile number for instant OTP' : 'Join India’s top network of pet care professionals'}
                </p>
              </div>
            </div>

            {!otpStep ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 block mb-1">
                    Mobile Number (+91 India)
                  </label>
                  <div className="flex rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-gray-50 dark:bg-gray-800">
                    <span className="px-3.5 py-3 text-xs font-bold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-r border-gray-200 dark:border-gray-700 flex items-center">
                      🇮🇳 +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      placeholder="98765 43210"
                      className="flex-1 px-3.5 py-3 text-sm font-bold text-gray-900 dark:text-white focus:outline-hidden"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={phoneNumber.length < 10}
                  className="w-full bg-[#FF6B35] hover:bg-[#e05825] disabled:opacity-40 text-white text-xs font-bold py-3.5 rounded-2xl shadow-md cursor-pointer transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Get Instant OTP</span> <ArrowRight className="w-4 h-4" />
                </button>

                {/* Social Login Integrations */}
                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Or Continue With</span>
                  <div className="flex gap-3 mt-3">
                    <button
                      type="button"
                      onClick={() => { setIsLoggedIn(true); confetti({ particleCount: 50 }); }}
                      className="flex-1 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <span className="text-sm">🌐</span> Google
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsLoggedIn(true); confetti({ particleCount: 50 }); }}
                      className="flex-1 p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-xs font-bold flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <span className="text-sm">🍎</span> Apple ID
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="text-center py-2">
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    OTP sent to <strong className="text-gray-900 dark:text-white">+91 {phoneNumber}</strong>
                  </p>
                  <p className="text-[10px] text-[#3BB273] font-bold mt-0.5">Demo OTP: 4321</p>
                </div>

                <div className="flex justify-center gap-2">
                  {[0, 1, 2, 3].map((idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      value={otpValue[idx]}
                      onChange={(e) => {
                        const val = e.target.value;
                        const copy = [...otpValue];
                        copy[idx] = val;
                        setOtpValue(copy);
                      }}
                      className="w-12 h-12 text-center text-lg font-bold border rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:border-[#FF6B35] focus:outline-hidden"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#3BB273] hover:bg-[#329862] text-white text-xs font-bold py-3.5 rounded-2xl shadow-md cursor-pointer transition-all"
                >
                  Verify & Continue
                </button>
              </form>
            )}
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#3BB273] flex items-center justify-center mx-auto text-2xl font-bold">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
              Successfully Authenticated!
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              Welcome to Petlynk India. Your profile is active.
            </p>
            <button
              onClick={onClose}
              className="bg-[#FF6B35] text-white text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer"
            >
              Continue to Dashboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
