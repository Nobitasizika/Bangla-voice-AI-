import React from 'react';
import { Volume2, Megaphone, Radio } from 'lucide-react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  audioRef?: React.RefObject<HTMLAudioElement | null>;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying }) => {
  return (
    <div className="relative overflow-hidden rounded-lg bg-white/5 border border-white/10 p-6 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Loudspeaker Status Icon */}
        <div className="flex items-center gap-4">
          <div className={`relative flex items-center justify-center w-14 h-14 rounded-md transition-all duration-300 ${
            isPlaying 
              ? 'bg-[#FF4D00] text-black shadow-lg shadow-[#FF4D00]/30 scale-105' 
              : 'bg-white/10 text-white/60 border border-white/10'
          }`}>
            <Megaphone className={`w-8 h-8 transition-transform ${isPlaying ? 'animate-bounce text-black' : 'text-white/80'}`} />
            
            {isPlaying && (
              <>
                <span className="absolute -right-2 w-5 h-5 border-2 border-[#FF4D00] rounded-full animate-ping opacity-80"></span>
                <span className="absolute -right-4 w-9 h-9 border-2 border-white/40 rounded-full animate-ping opacity-40"></span>
              </>
            )}
          </div>

          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? 'bg-[#FF4D00] animate-pulse' : 'bg-white/30'}`}></span>
              <h3 className="text-sm uppercase tracking-[0.2em] font-extrabold text-white">
                {isPlaying ? 'কথা বলা শুরু হয়েছে...' : 'মাইকিং প্রস্তুত আছে'}
              </h3>
            </div>
            <p className="text-xs text-white/50 mt-1 font-medium">
              {isPlaying ? 'পাংশা বাজারের ইলিশ অফার ভয়েস অ্যানাউন্সমেন্ট প্লে হচ্ছে' : 'প্লে বাটনে ক্লিক করে বাংলাদেশি পুরুষ ভয়েস শুনুন ও ডাউনলোড করুন'}
            </p>
          </div>
        </div>

        {/* Equalizer Wave Visualiser */}
        <div className="flex items-center gap-1.5 h-12 px-5 py-2 bg-black/60 rounded-md border border-white/10 w-full sm:w-auto justify-center">
          {[40, 70, 30, 85, 50, 95, 60, 40, 80, 65, 90, 45, 75, 55, 35, 80, 60].map((height, i) => (
            <div
              key={i}
              className={`w-1 rounded-sm transition-all duration-200 ${
                isPlaying
                  ? 'bg-[#FF4D00] animate-pulse shadow-[0_0_8px_#FF4D00]'
                  : 'bg-white/20 h-2'
              }`}
              style={{
                height: isPlaying ? `${Math.max(10, (height * Math.sin((i + 1) * 0.8)) % 40)}px` : '6px',
                animationDelay: `${i * 0.08}s`,
                animationDuration: '0.6s'
              }}
            ></div>
          ))}
        </div>

      </div>
    </div>
  );
};

