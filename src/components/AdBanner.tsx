import React from 'react';
import { Megaphone } from 'lucide-react';

interface AdBannerProps {
  enableAds: boolean;
  slot?: 'top' | 'bottom';
}

export const AdBanner: React.FC<AdBannerProps> = ({ enableAds, slot = 'bottom' }) => {
  if (!enableAds) return null;

  return (
    <div className="w-full my-4 p-3 rounded-xl bg-[#090e1c] border border-cyan-500/20 flex flex-col items-center justify-center text-center space-y-1 overflow-hidden relative">
      <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-cyan-400 font-mono">
        <Megaphone className="w-3 h-3 text-cyan-400" />
        <span>স্পন্সরড বিজ্ঞাপন (SPONSORED AD)</span>
      </div>
      <div className="w-full h-16 sm:h-20 bg-gradient-to-r from-indigo-950/40 via-purple-950/40 to-cyan-950/40 rounded-lg border border-white/5 flex items-center justify-center text-white/50 text-xs font-semibold">
        Google AdSense / Custom Banner Space ({slot === 'top' ? 'Leaderboard 728x90' : 'Banner 468x60'})
      </div>
    </div>
  );
};
