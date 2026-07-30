import React from 'react';
import { PARTNER_LOGOS } from '../data/mockData';

export const PartnerLogos: React.FC = () => {
  return (
    <div className="py-12 bg-[#FAFAFA] dark:bg-gray-950 border-y border-gray-200/60 dark:border-gray-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center mb-6">
        <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Powered By Industry Leaders & Trusted Brands Across India
        </span>
      </div>

      <div className="flex items-center gap-8 justify-center flex-wrap max-w-6xl mx-auto px-4">
        {PARTNER_LOGOS.map((partner, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-2xs hover:shadow-md transition-all hover:-translate-y-0.5 cursor-default"
          >
            <span className="text-xl">{partner.icon}</span>
            <span className="text-xs font-bold text-gray-800 dark:text-gray-200 font-heading">
              {partner.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
