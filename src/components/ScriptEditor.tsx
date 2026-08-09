import React, { useState } from 'react';
import { Copy, RotateCcw, Check, Sparkles, RefreshCw, Trash2, Clipboard, Type, Send, Mic } from 'lucide-react';
import { DEFAULT_ANNOUNCEMENT } from '../data/presets';

interface ScriptEditorProps {
  text: string;
  setText: (text: string) => void;
  onGenerateVoice: () => void;
  isGeneratingVoice: boolean;
  onGenerateAiScript: () => void;
  isGeneratingScript: boolean;
  remainingGenerations: number;
}

export const ScriptEditor: React.FC<ScriptEditorProps> = ({
  text,
  setText,
  onGenerateVoice,
  isGeneratingVoice,
  onGenerateAiScript,
  isGeneratingScript,
  remainingGenerations,
}) => {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg'>('base');

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaste = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      if (clipboardText) {
        setText(clipboardText);
      }
    } catch (e) {
      console.error('Failed to read clipboard', e);
    }
  };

  const handleClear = () => {
    setText('');
  };

  const handleReset = () => {
    setText(DEFAULT_ANNOUNCEMENT);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  const fontClasses = {
    sm: 'text-sm font-semibold',
    base: 'text-base font-bold',
    lg: 'text-lg sm:text-xl font-bold',
  };

  return (
    <div className="bg-[#0e1424]/90 rounded-2xl border border-cyan-500/20 p-4 sm:p-6 shadow-2xl space-y-4 backdrop-blur-md relative overflow-hidden">
      
      {/* Editor Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <Type className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-extrabold text-white tracking-wide">
            আপনার ভয়েস টেক্সট (TEXT EDITOR)
          </h2>
        </div>

        {/* Text Actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handlePaste}
            className="flex items-center gap-1 text-[11px] font-bold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors"
            title="ক্লিপবোর্ড থেকে পেস্ট করুন"
          >
            <Clipboard className="w-3.5 h-3.5 text-cyan-400" />
            <span>পেস্ট</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="flex items-center gap-1 text-[11px] font-bold text-rose-400 hover:text-rose-300 bg-rose-950/30 hover:bg-rose-900/40 px-2.5 py-1.5 rounded-lg border border-rose-800/40 transition-colors"
            title="সব কিছু মুছে ফেলুন"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>মুছুন</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] font-bold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors"
            title="মূল টেক্সট আনুন"
          >
            <RotateCcw className="w-3.5 h-3.5 text-indigo-400" />
            <span>ডিফল্ট</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 text-[11px] font-bold text-white/70 hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/10 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-purple-400" />}
            <span>{copied ? 'কপি হয়েছে' : 'কপি'}</span>
          </button>
        </div>
      </div>

      {/* Main Text Area */}
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="এখানে আপনার যেকোনো খবর, গল্প, কমার্শিয়াল বা প্রচারের বাংলা টেক্সট লিখুন..."
          className={`w-full bg-black/80 border border-cyan-500/30 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 leading-relaxed transition-all resize-y font-sans tracking-tight min-h-[140px] ${fontClasses[fontSize]}`}
        />

        {/* Counter Info */}
        <div className="absolute bottom-3 right-3 flex items-center gap-3 text-[10px] uppercase font-mono text-white/50 bg-black/90 px-3 py-1 rounded-lg border border-white/10">
          <span>WORDS: <strong className="text-white">{wordCount}</strong></span>
          <span>|</span>
          <span>CHARS: <strong className="text-cyan-400">{charCount}</strong></span>
        </div>
      </div>

      {/* Quick Gemini Sample Text Chips */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-white/50 text-[11px] font-bold">স্যাম্পল টেক্সট:</span>
          {[
            { label: '✨ জেমিনি পরিচিতি', text: 'আমি জেমিনি ভয়েস এআই। আমি বাংলাদেশের ৬৪ জেলার ভাষায় ভয়েস জেনারেট করে দিতে পারি।' },
            { label: '📢 ডিজিটাল বিজ্ঞাপন', text: 'বিশেষ ছাড়! আমাদের শোরুমে যেকোনো কেনাকাটায় পাচ্ছেন ২০% নিশ্চিত ক্যাশব্যাক!' },
            { label: '🎭 নাটকের ডায়ালগ', text: 'আরে দোস্ত, তুই এতদিন কোথায় ছিলি? তোকে ছাড়া আমাদের আড্ডাটাই জমে না!' },
          ].map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setText(chip.text)}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-[10px] font-bold transition-colors"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* AI Writer Button */}
        <button
          type="button"
          onClick={onGenerateAiScript}
          disabled={isGeneratingScript}
          className="px-3 py-1.5 rounded-lg bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-300 text-[11px] font-bold transition-all flex items-center gap-1.5"
        >
          {isGeneratingScript ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          )}
          <span>AI স্ক্রিপ্ট রাইটার</span>
        </button>
      </div>

      {/* Big Main Voice Generation Action Button */}
      <button
        type="button"
        onClick={onGenerateVoice}
        disabled={isGeneratingVoice || !text.trim()}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-400 hover:from-indigo-500 hover:to-cyan-300 text-white font-black text-base uppercase tracking-wider transition-all shadow-xl shadow-cyan-500/20 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isGeneratingVoice ? (
          <>
            <RefreshCw className="w-5 h-5 animate-spin text-white" />
            <span>ভয়েস জেনারেট হচ্ছে... (অনুগ্রহ করে অপেক্ষা করুন)</span>
          </>
        ) : (
          <>
            <Mic className="w-5 h-5 text-white" />
            <span>ভয়েস জেনারেট করুন (GENERATE VOICE)</span>
          </>
        )}
      </button>

    </div>
  );
};
