import React from 'react';
import { Sparkles, Radio, Mic, Lock, Crown } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  onOpenSubscription: () => void;
  remainingGenerations: number;
  isProUser: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAdmin,
  onOpenSubscription,
  remainingGenerations,
  isProUser,
}) => {
  return (
    <header className="h-20 border-b border-cyan-500/20 bg-[#080d1a]/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 lg:px-12 flex items-center justify-between shrink-0 py-3 shadow-xl">
      {/* Brand & Gemini AI Logo */}
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 rounded-xl flex items-center justify-center font-black text-white text-lg tracking-wider shadow-lg shadow-cyan-500/20 shrink-0">
          <Mic className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white leading-tight">
              জেমিনি <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400">ভয়েস এআই</span>
            </h1>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <Radio className="w-3 h-3 mr-1 animate-pulse text-cyan-400" />
              Gemini Bengali Voice AI
            </span>
          </div>
          <p className="text-[11px] text-white/60 font-medium">
            বাংলাদেশের ৬৪ জেলার খাঁটি আঞ্চলিক ভয়েস, প্রমিত বাংলা ও নাটকের ভয়েস জেনারেটর
          </p>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Subscription Status Pill */}
        <button
          onClick={onOpenSubscription}
          className={`px-3 py-1.5 rounded-lg border flex items-center gap-2 text-xs font-bold transition-all shadow-lg ${
            isProUser
              ? 'bg-gradient-to-r from-emerald-600 to-teal-500 border-emerald-400 text-white'
              : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 border-cyan-400 text-white hover:opacity-95'
          }`}
        >
          <Crown className="w-4 h-4 text-amber-300" />
          <span>{isProUser ? 'PRO UNLIMITED' : `ফ্রি বাকি: ${remainingGenerations}টি`}</span>
        </button>

        {/* Admin Panel Button */}
        <button
          onClick={onOpenAdmin}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold"
          title="এডমিন প্যানেল"
        >
          <Lock className="w-4 h-4 text-cyan-400" />
          <span className="hidden sm:inline">এডমিন</span>
        </button>
      </div>
    </header>
  );
};
