import React from 'react';
import { MapPin, User, Calendar, Volume2, Sparkles, Filter, Sliders } from 'lucide-react';
import { VOICE_OPTIONS } from '../data/presets';
import { ALL_64_DISTRICTS } from '../data/districts';
import { VoiceGender, VoiceAgeGroup } from '../types';

interface VoiceSettingsProps {
  selectedDistrict: string;
  setSelectedDistrict: (district: string) => void;
  selectedGender: VoiceGender;
  setSelectedGender: (gender: VoiceGender) => void;
  selectedAgeGroup: VoiceAgeGroup;
  setSelectedAgeGroup: (ageGroup: VoiceAgeGroup) => void;
  selectedVoice: 'Puck' | 'Fenrir' | 'Charon' | 'Zephyr' | 'Kore' | 'Aoede';
  setSelectedVoice: (voice: 'Puck' | 'Fenrir' | 'Charon' | 'Zephyr' | 'Kore' | 'Aoede') => void;
  selectedTone: 'hawker' | 'excited' | 'calm' | 'regional' | 'dramatic';
  setSelectedTone: (tone: 'hawker' | 'excited' | 'calm' | 'regional' | 'dramatic') => void;
  playbackSpeed: number;
  setPlaybackSpeed: (speed: number) => void;
}

export const VoiceSettings: React.FC<VoiceSettingsProps> = ({
  selectedDistrict,
  setSelectedDistrict,
  selectedGender,
  setSelectedGender,
  selectedAgeGroup,
  setSelectedAgeGroup,
  selectedVoice,
  setSelectedVoice,
  selectedTone,
  setSelectedTone,
  playbackSpeed,
  setPlaybackSpeed,
}) => {
  // Filter voices based on selected gender
  const filteredVoices = VOICE_OPTIONS.filter((v) => v.gender === selectedGender);

  return (
    <div className="bg-[#0e1424]/90 rounded-2xl border border-cyan-500/20 p-4 sm:p-6 shadow-2xl space-y-4 backdrop-blur-md relative overflow-hidden">
      {/* Top Gemini Ambient Glow Accent */}
      <div className="absolute -top-10 -left-10 w-48 h-48 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 opacity-15 blur-2xl rounded-full pointer-events-none"></div>

      {/* Control Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md">
            <Sliders className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-extrabold text-white tracking-wide">
            ভয়েস জেনারেটর সেটআপ (VOICE CONTROLS)
          </h2>
        </div>

        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 px-2.5 py-1 rounded-full border border-cyan-500/30 font-extrabold uppercase font-mono">
          Gemini Voice Engine
        </span>
      </div>

      {/* Grid Controls (District, Gender, Age) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        
        {/* 1. District Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-white/80 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>১. জেলা বা অঞ্চল নির্বাচন:</span>
          </label>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="w-full bg-black/70 border border-cyan-500/30 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 cursor-pointer"
          >
            <option value="প্রমিত বাংলা (ঢাকা)">📍 প্রমিত বাংলা (ঢাকা)</option>
            {ALL_64_DISTRICTS.map((d) => (
              <option key={d} value={d}>
                📍 {d} এর আঞ্চলিক ভাষা
              </option>
            ))}
          </select>
        </div>

        {/* 2. Gender Selector (ছেলে / মেয়ে) */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-white/80 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-purple-400" />
            <span>২. ভয়েস লিঙ্গ (GENDER):</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['পুরুষ', 'নারী'] as const).map((g) => {
              const isSelected = selectedGender === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGender(g);
                    // Switch default voice for gender
                    if (g === 'নারী' && selectedVoice !== 'Kore' && selectedVoice !== 'Aoede') {
                      setSelectedVoice('Kore');
                    } else if (g === 'পুরুষ' && (selectedVoice === 'Kore' || selectedVoice === 'Aoede')) {
                      setSelectedVoice('Puck');
                    }
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border flex items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-cyan-400 shadow-md ring-1 ring-cyan-400/50'
                      : 'bg-black/40 hover:bg-black/60 text-white/70 border-white/10'
                  }`}
                >
                  <span>{g === 'পুরুষ' ? '👨 ছেলে/পুরুষ' : '👩 মেয়ে/নারী'}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Age Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-white/80 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>৩. বয়স সীমা (AGE):</span>
          </label>
          <select
            value={selectedAgeGroup}
            onChange={(e) => setSelectedAgeGroup(e.target.value as any)}
            className="w-full bg-black/70 border border-purple-500/30 rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 cursor-pointer"
          >
            <option value="১৫-২৫ বছর (তরুণ)">⚡ ১৫-২৫ বছর (তরুণ & চটপটে)</option>
            <option value="২৫-৪০ বছর (প্রাপ্তবয়স্ক)">👔 ২৫-৪০ বছর (প্রাপ্তবয়স্ক & সাবলীল)</option>
            <option value="৪০-৬০ বছর (বয়স্ক)">👓 ৪০-৬০ বছর (গম্ভীর & অভিজ্ঞ)</option>
          </select>
        </div>

      </div>

      {/* Voice Personas & Tones Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-white/10">
        
        {/* Specific Speaker Persona Selection */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-white/80 flex items-center justify-between">
            <span>৪. ভয়েস চরিত্র (PERSONA):</span>
            <span className="text-[10px] text-cyan-400 font-mono">{filteredVoices.length} টি এভেইলেবল</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredVoices.map((v) => {
              const isSelected = selectedVoice === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVoice(v.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-900/80 to-indigo-900/80 border-cyan-400 text-white shadow-md ring-1 ring-cyan-400/40'
                      : 'bg-black/40 hover:bg-black/60 border-white/10 text-white/70'
                  }`}
                >
                  <div className="font-extrabold text-xs text-white truncate">{v.name}</div>
                  <div className="text-[10px] text-white/50 line-clamp-1 mt-0.5">{v.description}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tone Selector */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-white/80">
            ৫. ভয়েস প্রকাশের ঢং (TONE):
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {[
              { id: 'hawker', label: '📢 বাজার মাইকিং' },
              { id: 'regional', label: '🗺️ খাঁটি আঞ্চলিক' },
              { id: 'excited', label: '🔥 চটপটে প্রচার' },
              { id: 'calm', label: '😊 প্রমিত বাংলা' },
              { id: 'dramatic', label: '🎭 ড্রামেটিক/নাটক' },
            ].map((t) => {
              const isSelected = selectedTone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTone(t.id as any)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-all text-center ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-500 to-indigo-500 text-black border-cyan-400 font-black shadow'
                      : 'bg-black/40 hover:bg-black/60 text-white/70 border-white/10'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
