import React from 'react';
import { Radio, Mic, Crown, Infinity as InfinityIcon } from 'lucide-react';

interface HeaderProps {
  onOpenSubscription: () => void;
  remainingGenerations: number;
  isProUser: boolean;
  siteName?: string;
  siteTagline?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSubscription,
  remainingGenerations,
  isProUser,
  siteName = 'জেমিনি ভয়েস এআই',
  siteTagline = 'বাংলাদেশের ৬৪ জেলার খাঁটি আঞ্চলিক ভয়েস ও প্রমিত বাংলা এআই ভয়েস জেনারেটর',
}) => {
  return (
    <header className="h-20 border-b border-cyan-500/20 bg-[#080d1a]/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 lg:px-12 flex items-center justify-between shrink-0 py-3 shadow-xl">
      {/* Brand & Gemini AI Logo with Infinity Series styling */}
      <div className="flex items-center gap-3.5">
        <div className="relative">
          <div className="w-11 h-11 bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 rounded-xl flex items-center justify-center font-black text-white text-lg tracking-wider shadow-lg shadow-cyan-500/30 shrink-0">
            <Mic className="w-6 h-6 text-white" />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-black/80 rounded-full p-0.5 border border-cyan-400">
            <InfinityIcon className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white leading-tight flex items-center gap-2">
              <span>{siteName}</span>
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm">
              <InfinityIcon className="w-3 h-3 text-cyan-400" />
              <span>INFINITY SERIES</span>
            </span>
          </div>
          <p className="text-[11px] text-white/60 font-medium">
            {siteTagline}
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Subscription Status Pill */}
        <button
          onClick={onOpenSubscription}
          className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 text-xs font-black transition-all shadow-lg active:scale-95 ${
            isProUser
              ? 'bg-gradient-to-r from-emerald-600 to-teal-500 border-emerald-400 text-white shadow-emerald-500/20'
              : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 border-cyan-400 text-white hover:opacity-95 shadow-indigo-500/20'
          }`}
        >
          <Crown className="w-4 h-4 text-amber-300 fill-amber-300" />
          <span>{isProUser ? 'PRO UNLIMITED' : `ফ্রি বাকি: ${remainingGenerations}টি`}</span>
        </button>
      </div>
    </header>
  );
};
