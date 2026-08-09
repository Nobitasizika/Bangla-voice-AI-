import React from 'react';
import { PRESET_SCRIPTS } from '../data/presets';
import { PresetScript } from '../types';
import { Fish, Waves, ShoppingBag, Store, CheckCircle2 } from 'lucide-react';

interface PresetsListProps {
  currentText: string;
  onSelectPreset: (script: PresetScript) => void;
}

export const PresetsList: React.FC<PresetsListProps> = ({ currentText, onSelectPreset }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Fish':
        return <Fish className="w-4 h-4 text-[#FF4D00]" />;
      case 'Waves':
        return <Waves className="w-4 h-4 text-[#FF4D00]" />;
      case 'ShoppingBag':
        return <ShoppingBag className="w-4 h-4 text-[#FF4D00]" />;
      case 'Store':
        return <Store className="w-4 h-4 text-[#FF4D00]" />;
      default:
        return <Fish className="w-4 h-4 text-[#FF4D00]" />;
    }
  };

  return (
    <div className="bg-white/5 rounded-lg border border-white/10 p-6 shadow-xl space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-block px-2.5 py-1 border border-[#FF4D00] text-[#FF4D00] text-[10px] font-bold uppercase tracking-widest rounded-sm">
            PRESETS
          </span>
          <h2 className="text-sm uppercase tracking-[0.2em] font-extrabold text-white">
            তৈরি করা পাংশা বাজার মাইকিং স্ক্রিপ্টসমূহ
          </h2>
        </div>
        <span className="text-[10px] text-white/50 font-mono font-bold uppercase tracking-widest">
          ONE-CLICK SELECT
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {PRESET_SCRIPTS.map((preset) => {
          const isSelected = currentText.trim() === preset.text.trim();
          return (
            <div
              key={preset.id}
              onClick={() => onSelectPreset(preset)}
              className={`p-4 rounded-md border text-left cursor-pointer transition-all duration-200 relative group flex flex-col justify-between ${
                isSelected
                  ? 'bg-black border-[#FF4D00] shadow-lg ring-1 ring-[#FF4D00]'
                  : 'bg-white/5 hover:bg-white/10 border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getIcon(preset.icon)}
                    <h3 className="font-extrabold text-xs uppercase tracking-wider text-white">{preset.title}</h3>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-[#FF4D00] shrink-0" />
                  )}
                </div>
                <p className="text-xs text-white/80 leading-relaxed line-clamp-3 bg-black/60 p-3 rounded-md border border-white/10 font-sans">
                  “{preset.text}”
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between text-[10px] text-white/50 uppercase tracking-widest font-mono font-bold">
                <span className="bg-white/5 px-2 py-0.5 rounded border border-white/10">
                  {preset.category}
                </span>
                <span className={`font-bold transition-colors ${isSelected ? 'text-[#FF4D00]' : 'group-hover:text-white'}`}>
                  {isSelected ? 'SELECTED' : 'SELECT PRESET →'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

