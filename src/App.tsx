import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AudioVisualizer } from './components/AudioVisualizer';
import { ScriptEditor } from './components/ScriptEditor';
import { VoiceSettings } from './components/VoiceSettings';
import { VoicePlayer } from './components/VoicePlayer';
import { AdminPanel } from './components/AdminPanel';
import { SubscriptionModal } from './components/SubscriptionModal';
import { AdBanner } from './components/AdBanner';
import { DEFAULT_ANNOUNCEMENT } from './data/presets';
import { SpeechResponse, AdminSettings, PaymentRequest, VoiceGender, VoiceAgeGroup } from './types';
import { Sparkles, Globe, Lock, Crown, Info, CheckCircle2, Mic2, Shield, Infinity as InfinityIcon } from 'lucide-react';

const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  freeLimit: 10,
  monthlyPrice: 199,
  yearlyPrice: 1499,
  bkashNumber: '01712345678',
  nagadNumber: '01812345678',
  rocketNumber: '01912345678',
  enableAds: true,
  adminPassword: 'admin',
  siteName: 'জেমিনি ভয়েস এআই',
  siteTagline: 'বাংলাদেশের ৬৪ জেলার খাঁটি আঞ্চলিক ভয়েস ও প্রমিত বাংলা এআই ভয়েস জেনারেটর',
  siteAnnouncement: 'বাংলাদেশের ৬৪ জেলার ভাষায় এআই ভয়েস জেনারেট করুন — Infinity Series!',
  customPromptInstruction: 'natural, energetic, clear Bangladeshi speaker with authentic local district dialect',
  proPhoneNumbers: [],
};

export default function App() {
  // Routing State for Separate Admin Page Link (#/admin or ?admin)
  const [currentView, setCurrentView] = useState<'main' | 'admin'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash === '#/admin' || hash === '#admin' || search.includes('admin')) {
        return 'admin';
      }
    }
    return 'main';
  });

  // Hash listener for seamless routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash === '#/admin' || hash === '#admin' || search.includes('admin')) {
        setCurrentView('admin');
      } else {
        setCurrentView('main');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Admin & Subscription State
  const [adminSettings, setAdminSettings] = useState<AdminSettings>(() => {
    const saved = localStorage.getItem('gemini_admin_settings');
    return saved ? { ...DEFAULT_ADMIN_SETTINGS, ...JSON.parse(saved) } : DEFAULT_ADMIN_SETTINGS;
  });

  const [usedCount, setUsedCount] = useState<number>(() => {
    const saved = localStorage.getItem('gemini_used_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [isProUser, setIsProUser] = useState<boolean>(() => {
    return localStorage.getItem('gemini_is_pro') === 'true';
  });

  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>(() => {
    const saved = localStorage.getItem('gemini_payment_requests');
    return saved ? JSON.parse(saved) : [];
  });

  const [isSubModalOpen, setIsSubModalOpen] = useState(false);

  // Core Voice State
  const [text, setText] = useState<string>(DEFAULT_ANNOUNCEMENT);
  const [selectedDistrict, setSelectedDistrict] = useState<string>('ঢাকা');
  const [selectedGender, setSelectedGender] = useState<VoiceGender>('পুরুষ');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<VoiceAgeGroup>('১৫-২৫ বছর (তরুণ)');
  const [selectedVoice, setSelectedVoice] = useState<'Puck' | 'Fenrir' | 'Charon' | 'Zephyr' | 'Kore' | 'Aoede'>('Puck');
  const [selectedTone, setSelectedTone] = useState<'hawker' | 'excited' | 'calm' | 'regional' | 'dramatic'>('regional');
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);
  const [audioData, setAudioData] = useState<SpeechResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('gemini_admin_settings', JSON.stringify(adminSettings));
  }, [adminSettings]);

  useEffect(() => {
    localStorage.setItem('gemini_used_count', usedCount.toString());
  }, [usedCount]);

  useEffect(() => {
    localStorage.setItem('gemini_payment_requests', JSON.stringify(paymentRequests));
  }, [paymentRequests]);

  const remainingGenerations = Math.max(0, adminSettings.freeLimit - usedCount);

  // Speech Generation
  const handleGenerateSpeech = async () => {
    if (!text.trim()) {
      setErrorMessage('অনুগ্রহ করে ভয়েসের জন্য বাংলা টেক্সট লিখুন।');
      return;
    }

    // Check free limit
    if (!isProUser && remainingGenerations <= 0) {
      setIsSubModalOpen(true);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text.trim(),
          voice: selectedVoice,
          tone: selectedTone,
          district: selectedDistrict,
          gender: selectedGender,
          ageGroup: selectedAgeGroup,
          customInstruction: adminSettings.customPromptInstruction,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'ভয়েস জেনারেট করতে সমস্যা হয়েছে।');
      }

      setAudioData(data);
      setIsPlaying(true);

      // Increment usage count if not PRO
      if (!isProUser) {
        setUsedCount((prev) => prev + 1);
      }
    } catch (err: any) {
      console.error('Error generating TTS:', err);
      setErrorMessage(err.message || 'ভয়েস সার্ভারে যোগাযোগে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।');
    } finally {
      setIsLoading(false);
    }
  };

  // AI Script Generator
  const handleGenerateAiScript = async () => {
    setIsGeneratingScript(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-market-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          item: `${selectedDistrict} এর স্পেশাল ভয়েস স্ক্রিপ্ট`,
          location: selectedDistrict,
          offerDetails: 'বিশেষ ঘোষণা',
        }),
      });

      const data = await response.json();
      if (data.text) {
        setText(data.text);
      }
    } catch (err: any) {
      console.error('Error generating AI text:', err);
    } finally {
      setIsGeneratingScript(false);
    }
  };

  // Submit Payment Request
  const handleSubmitPayment = (paymentData: Omit<PaymentRequest, 'id' | 'status' | 'date'>) => {
    const newReq: PaymentRequest = {
      ...paymentData,
      id: Date.now().toString(),
      status: 'pending',
      date: new Date().toLocaleString('bn-BD'),
    };
    setPaymentRequests([newReq, ...paymentRequests]);
  };

  // Admin Actions
  const handleApprovePayment = (id: string) => {
    setPaymentRequests(
      paymentRequests.map((r) => (r.id === id ? { ...r, status: 'approved' } : r))
    );
    setIsProUser(true);
    localStorage.setItem('gemini_is_pro', 'true');
  };

  const handleRejectPayment = (id: string) => {
    setPaymentRequests(
      paymentRequests.map((r) => (r.id === id ? { ...r, status: 'rejected' } : r))
    );
  };

  const handleAddProPhone = (phone: string) => {
    const updatedPhones = [...(adminSettings.proPhoneNumbers || []), phone];
    setAdminSettings({ ...adminSettings, proPhoneNumbers: updatedPhones });
  };

  // Render Standalone Dedicated Admin Control Page if URL is #/admin
  if (currentView === 'admin') {
    return (
      <AdminPanel
        settings={adminSettings}
        onUpdateSettings={setAdminSettings}
        paymentRequests={paymentRequests}
        onApprovePayment={handleApprovePayment}
        onRejectPayment={handleRejectPayment}
        onAddProPhone={handleAddProPhone}
        onBackToMainSite={() => {
          window.location.hash = '';
          setCurrentView('main');
        }}
      />
    );
  }

  // Render Main User Application View
  return (
    <div className="min-h-screen bg-[#080d1a] text-white flex flex-col font-sans relative overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* Gemini Purple/Indigo Glowing Backdrop */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 rounded-full blur-[160px] opacity-15 pointer-events-none"></div>

      {/* Header (Clean User Header without prominent Admin button) */}
      <Header
        siteName={adminSettings.siteName}
        siteTagline={adminSettings.siteTagline}
        onOpenSubscription={() => setIsSubModalOpen(true)}
        remainingGenerations={remainingGenerations}
        isProUser={isProUser}
      />

      {/* Announcement Bar */}
      {adminSettings.siteAnnouncement && (
        <div className="bg-gradient-to-r from-indigo-900/80 via-purple-900/80 to-cyan-900/80 text-cyan-200 text-xs font-bold py-2 px-4 text-center border-b border-cyan-500/20 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse shrink-0" />
          <span>{adminSettings.siteAnnouncement}</span>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 space-y-6 relative z-10">
        
        {/* Top Ad Banner */}
        <AdBanner enableAds={adminSettings.enableAds} slot="top" />

        {/* Audio Visualizer */}
        <AudioVisualizer isPlaying={isPlaying} />

        {/* Voice Controls Sitting Directly ABOVE Text Box */}
        <VoiceSettings
          selectedDistrict={selectedDistrict}
          setSelectedDistrict={setSelectedDistrict}
          selectedGender={selectedGender}
          setSelectedGender={setSelectedGender}
          selectedAgeGroup={selectedAgeGroup}
          setSelectedAgeGroup={setSelectedAgeGroup}
          selectedVoice={selectedVoice}
          setSelectedVoice={setSelectedVoice}
          selectedTone={selectedTone}
          setSelectedTone={setSelectedTone}
          playbackSpeed={playbackSpeed}
          setPlaybackSpeed={setPlaybackSpeed}
        />

        {/* Text Area + Voice Generate Button */}
        <ScriptEditor
          text={text}
          setText={setText}
          onGenerateVoice={handleGenerateSpeech}
          isGeneratingVoice={isLoading}
          onGenerateAiScript={handleGenerateAiScript}
          isGeneratingScript={isGeneratingScript}
          remainingGenerations={remainingGenerations}
        />

        {/* Player Result */}
        <VoicePlayer
          isLoading={isLoading}
          audioData={audioData}
          playbackSpeed={playbackSpeed}
          errorMessage={errorMessage}
        />

        {/* Bottom Ad Banner */}
        <AdBanner enableAds={adminSettings.enableAds} slot="bottom" />

        {/* Download & Server Export Info */}
        <div className="bg-[#0e1424]/80 rounded-2xl border border-cyan-500/20 p-5 text-xs text-white/70 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2 font-bold text-white">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>ওয়েবসাইটে হোস্ট ও অ্যাডমিন প্যানেল গাইড:</span>
            </div>
            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 font-mono px-2 py-0.5 rounded font-bold">
              INFINITY SERIES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-white/60">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                <strong>গোপন এডমিন লিঙ্ক:</strong> ব্রাউজারের লিঙ্কের শেষে <code className="text-cyan-300 bg-black/40 px-1 py-0.5 rounded">#/admin</code> যোগ করে আলাদাভাবে এডমিন প্যানেলে প্রবেশ করা যাবে।
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <p>
                <strong>এডমিন প্যানেল থেকে ফুল কন্ট্রোল:</strong> বিকাশ/নগদ নম্বর, প্রাইসিং, প্যাকেজ ফি ও টেক্সট যেকোনো সময় আপডেট করা যাবে।
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Subscription Modal */}
      <SubscriptionModal
        isOpen={isSubModalOpen}
        onClose={() => setIsSubModalOpen(false)}
        adminSettings={adminSettings}
        remainingGenerations={remainingGenerations}
        onSubmitPayment={handleSubmitPayment}
      />

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 bg-[#060913] py-4 px-4 text-center text-[11px] text-white/40 font-mono flex flex-wrap items-center justify-between max-w-4xl mx-auto w-full gap-2">
        <span>© {new Date().getFullYear()} GEMINI BENGALI VOICE AI • Infinity Series</span>
        <a
          href="#/admin"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = '#/admin';
            setCurrentView('admin');
          }}
          className="text-white/30 hover:text-cyan-400 transition-colors flex items-center gap-1"
          title="এডমিন সাইটে যান"
        >
          <Shield className="w-3 h-3 text-cyan-400/50" />
          <span>এডমিন পোর্টাল</span>
        </a>
      </footer>
    </div>
  );
}
