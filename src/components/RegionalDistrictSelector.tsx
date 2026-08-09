import React, { useState } from 'react';
import { MapPin, Compass, Search, Sparkles, Check, ChevronDown } from 'lucide-react';
import { BANGLADESH_DIVISIONS, DISTRICT_OPTIONS, ALL_64_DISTRICTS } from '../data/districts';
import { DistrictOption } from '../types';

interface RegionalDistrictSelectorProps {
  selectedDistrict: string;
  onSelectDistrict: (districtName: string, sampleText?: string) => void;
}

export const RegionalDistrictSelector: React.FC<RegionalDistrictSelectorProps> = ({
  selectedDistrict,
  onSelectDistrict,
}) => {
  const [selectedDivision, setSelectedDivision] = useState<string>('সকল জেলা (৬৪টি)');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Filter districts
  const filteredFeatured = DISTRICT_OPTIONS.filter((d) => {
    const matchesDiv = selectedDivision === 'সকল জেলা (৬৪টি)' || d.division === selectedDivision;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.division.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiv && matchesSearch;
  });

  const filtered64Districts = ALL_64_DISTRICTS.filter((dist) =>
    dist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white/5 rounded-lg border border-white/10 p-6 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-block px-2.5 py-1 border border-[#FF4D00] text-[#FF4D00] text-[10px] font-bold uppercase tracking-widest rounded-sm">
            64 DISTRICT ACCENTS
          </span>
          <h2 className="text-sm uppercase tracking-[0.2em] font-extrabold text-white">
            বাংলাদেশের ৬৪ জেলার আঞ্চলিক ভয়েস সিলেক্ট করুন
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] bg-[#FF4D00]/20 text-[#FF4D00] px-2.5 py-1 rounded-sm border border-[#FF4D00]/30 font-extrabold uppercase tracking-widest">
            {selectedDistrict || 'প্রমিত বাংলা'}
          </span>
        </div>
      </div>

      {/* Division Tabs & Search */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 bg-black/60 p-2 rounded-md border border-white/10">
          <Search className="w-4 h-4 text-white/40 ml-2 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="জেলা বা আঞ্চলিক ভাষার নাম খুঁজুন (যেমন: বরিশাল, সিলেট, চট্টগ্রাম, রাজবাড়ী)..."
            className="w-full bg-transparent text-xs text-white placeholder-white/40 focus:outline-none"
          />
        </div>

        {/* Divisions Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {BANGLADESH_DIVISIONS.map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setSelectedDivision(div)}
              className={`px-3 py-1.5 rounded-sm whitespace-nowrap text-[11px] font-bold uppercase tracking-wider transition-colors ${
                selectedDivision === div
                  ? 'bg-[#FF4D00] text-black'
                  : 'bg-white/5 text-white/60 hover:text-white border border-white/10'
              }`}
            >
              {div}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Regional Dialects (Quick Click Cards) */}
      <div className="space-y-2">
        <div className="text-[11px] font-bold uppercase tracking-wider text-white/70 flex items-center justify-between">
          <span>জনপ্রিয় আঞ্চলিক ডায়ালেক্ট ও সুর (১-ক্লিকে লোড করুন):</span>
          <span className="text-[#FF4D00] font-mono text-[10px]">GEMINI DIALECT AI</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredFeatured.map((dist) => {
            const isSelected = selectedDistrict === dist.name;
            return (
              <div
                key={dist.id}
                onClick={() => onSelectDistrict(dist.name, dist.sampleText)}
                className={`p-3.5 rounded-md border cursor-pointer transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-black border-[#FF4D00] shadow-lg ring-1 ring-[#FF4D00]'
                    : 'bg-white/5 hover:bg-white/10 border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-extrabold text-xs text-white flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF4D00]" />
                      {dist.name}
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-[#FF4D00]" />}
                  </div>
                  <p className="text-[11px] text-white/70 line-clamp-2 leading-relaxed font-sans bg-black/40 p-2 rounded border border-white/5">
                    “{dist.sampleText}”
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[10px] text-white/50 uppercase tracking-widest font-mono">
                  <span>{dist.division}</span>
                  <span className={`font-bold ${isSelected ? 'text-[#FF4D00]' : 'text-white/70'}`}>
                    {isSelected ? 'SELECTED' : 'SELECT ACCENT →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Collapsible Expandable All 64 Districts List */}
      <div className="pt-2 border-t border-white/10">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-3 rounded bg-black/40 border border-white/10 hover:border-white/20 text-xs text-white font-bold uppercase tracking-wider transition-colors"
        >
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#FF4D00]" />
            <span>বাংলাদেশের সকল ৬৪ টি জেলা থেকে নির্বাচন করুন ({filtered64Districts.length} টি জেলা)</span>
          </div>
          <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </button>

        {isExpanded && (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-h-60 overflow-y-auto p-2 bg-black/80 rounded border border-white/10">
            {filtered64Districts.map((dist, idx) => {
              const isSelected = selectedDistrict === dist;
              return (
                <button
                  key={`${dist}-${idx}`}
                  type="button"
                  onClick={() => onSelectDistrict(dist)}
                  className={`px-3 py-2 rounded text-left text-xs font-bold transition-all border ${
                    isSelected
                      ? 'bg-[#FF4D00] text-black border-[#FF4D00]'
                      : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/10'
                  }`}
                >
                  📍 {dist}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
