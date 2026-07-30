import React, { useState } from 'react';
import { SAMPLE_PET_RECORDS } from '../data/mockData';
import { 
  X, 
  ShieldCheck, 
  Download, 
  Plus, 
  QrCode, 
  Bell, 
  FileText, 
  Activity, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

interface HealthVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HealthVaultModal: React.FC<HealthVaultModalProps> = ({ isOpen, onClose }) => {
  const [selectedPetIndex, setSelectedPetIndex] = useState(0);

  if (!isOpen) return null;

  const currentPet = SAMPLE_PET_RECORDS[selectedPetIndex] || SAMPLE_PET_RECORDS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-gray-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-gray-100 dark:border-gray-800 my-auto max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-gray-900 dark:hover:text-white cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 text-[#3BB273]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white font-heading">
                Digital Health & Vaccine Vault
              </h2>
              <span className="text-[10px] font-bold bg-[#3BB273] text-white px-2 py-0.5 rounded-full">
                Live Cloud Sync
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Verified Medical Passport & Automated Vet Reminders
            </p>
          </div>
        </div>

        {/* Pet Switcher Bar */}
        <div className="flex gap-2 mb-6">
          {SAMPLE_PET_RECORDS.map((pet, idx) => (
            <button
              key={pet.id}
              onClick={() => setSelectedPetIndex(idx)}
              className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                selectedPetIndex === idx
                  ? 'border-[#3BB273] bg-emerald-50 dark:bg-emerald-950/40 text-[#3BB273] font-bold shadow-xs'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <img src={pet.photo} alt={pet.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
              <div className="text-left">
                <div className="text-xs font-bold">{pet.name}</div>
                <div className="text-[10px] opacity-80">{pet.breed}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Pet Identity & Microchip Banner */}
        <div className="bg-[#FAFAFA] dark:bg-gray-800/80 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Species & Age</span>
            <span className="font-bold text-gray-900 dark:text-white">{currentPet.species} • {currentPet.ageYears} Yrs</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Current Weight</span>
            <span className="font-bold text-gray-900 dark:text-white">{currentPet.weightKg} kg</span>
          </div>
          <div className="sm:col-span-2">
            <span className="text-[10px] text-gray-400 font-bold uppercase block">Microchip RFID Tag</span>
            <span className="font-mono font-bold text-[#FF6B35]">{currentPet.microchipId}</span>
          </div>
        </div>

        {/* Vaccination Records Table */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Vaccination & Booster History
            </h3>
            <button 
              onClick={() => alert('New vaccine record uploaded!')}
              className="text-xs font-bold text-[#3BB273] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Upload Record
            </button>
          </div>

          <div className="space-y-2">
            {currentPet.vaccinations.map((vac, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">{vac.name}</div>
                  <div className="text-[10px] text-gray-500">Given: {vac.dateGiven} • Next Due: {vac.nextDue}</div>
                </div>

                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  vac.status === 'Up to Date'
                    ? 'bg-emerald-100 text-[#3BB273]'
                    : 'bg-amber-100 text-amber-600'
                }`}>
                  {vac.status === 'Up to Date' ? '✓ Protected' : '⚡ Due Soon'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp Reminders Bar */}
        <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-100 text-xs text-[#6C63FF] font-bold flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span>Automated WhatsApp Reminders Active</span>
          </div>
          <span className="text-[10px] bg-white dark:bg-gray-800 px-2.5 py-1 rounded-lg">ON</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => alert(`Medical Passport downloaded for ${currentPet.name}!`)}
            className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-xs font-bold py-3 rounded-2xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export Official PDF Passport
          </button>

          <button
            onClick={onClose}
            className="bg-[#3BB273] text-white text-xs font-bold px-6 py-3 rounded-2xl cursor-pointer"
          >
            Close Vault
          </button>
        </div>

      </div>
    </div>
  );
};
