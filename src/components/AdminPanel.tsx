import React, { useState } from 'react';
import {
  Lock,
  Settings,
  Users,
  DollarSign,
  Check,
  ShieldAlert,
  ToggleLeft,
  ToggleRight,
  Trash2,
  PlusCircle,
  CheckCircle,
  RefreshCw,
  Sparkles,
  ArrowLeft,
  Crown,
  CreditCard,
  MessageSquare,
  Globe,
  Infinity as InfinityIcon,
  Copy,
  ExternalLink,
  Sliders,
  Send,
  Zap
} from 'lucide-react';
import { AdminSettings, PaymentRequest } from '../types';

interface AdminPanelProps {
  settings: AdminSettings;
  onUpdateSettings: (newSettings: AdminSettings) => void;
  paymentRequests: PaymentRequest[];
  onApprovePayment: (id: string) => void;
  onRejectPayment: (id: string) => void;
  onAddProPhone: (phone: string) => void;
  onBackToMainSite: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  settings,
  onUpdateSettings,
  paymentRequests,
  onApprovePayment,
  onRejectPayment,
  onAddProPhone,
  onBackToMainSite,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  const [formSettings, setFormSettings] = useState<AdminSettings>(settings);
  const [activeTab, setActiveTab] = useState<'overview' | 'settings' | 'payments' | 'pro_users' | 'ai_prompts' | 'ads'>('overview');
  const [manualPhone, setManualPhone] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === formSettings.adminPassword) {
      setIsAuthenticated(true);
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formSettings);
    alert('✅ এডমিন সেটিংস সফলভাবে সেভ এবং ওয়েবসাইটে আপডেট হয়েছে!');
  };

  const handleAddManualPro = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualPhone.trim()) return;
    onAddProPhone(manualPhone.trim());
    setManualPhone('');
    alert(`✅ ${manualPhone.trim()} নম্বরটিকে সফলভাবে PRO Unlimited পারমিশন দেওয়া হয়েছে!`);
  };

  const adminDirectUrl = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}#/admin` : '#/admin';

  const copyAdminLink = () => {
    navigator.clipboard.writeText(adminDirectUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Stats calculation
  const pendingCount = paymentRequests.filter((r) => r.status === 'pending').length;
  const approvedCount = paymentRequests.filter((r) => r.status === 'approved').length;
  const totalRevenue = paymentRequests
    .filter((r) => r.status === 'approved')
    .reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="min-h-screen bg-[#070b16] text-white flex flex-col font-sans relative selection:bg-purple-500 selection:text-white">
      {/* Background Infinity Glow */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-700/20 via-indigo-600/20 to-cyan-500/20 blur-[140px] pointer-events-none rounded-full"></div>

      {/* Admin Top Navbar */}
      <header className="h-20 border-b border-purple-500/30 bg-[#0a0e1e]/90 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-purple-500/30">
            <Settings className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-xl font-black text-white tracking-tight">
                এডমিন প্যানেল <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400"> (ADMIN CONTROL CENTER)</span>
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-500/40">
                Infinity Series
              </span>
            </div>
            <p className="text-[11px] text-white/50">
              ওয়েবসাইটের সব টেক্সট, প্রাইসিং, বিকাশ/নগদ নম্বর ও ইউজার এক্সেস ম্যানেজমেন্ট
            </p>
          </div>
        </div>

        {/* Back to User Website Button */}
        <button
          onClick={onBackToMainSite}
          className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/90 font-bold text-xs flex items-center gap-2 transition-all hover:border-cyan-400"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>মূল ওয়েবসাইটে ফিরে যান</span>
        </button>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {!isAuthenticated ? (
          /* Password Authentication Gate */
          <div className="max-w-md mx-auto my-12 bg-[#0d1222] border border-purple-500/30 rounded-2xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center mx-auto text-white shadow-xl shadow-purple-500/30">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-black text-white">এডমিন সিকিউরিটি গেটওয়ে</h2>
              <p className="text-xs text-white/60">
                এডমিন প্যানেলে প্রবেশ করতে পাসওয়ার্ড দিন।
              </p>
              <div className="mt-2 inline-block bg-purple-950/60 border border-purple-500/30 px-3 py-1 rounded-lg text-xs font-mono text-cyan-300">
                ডিফল্ট পাসওয়ার্ড: <strong className="text-white">admin</strong>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="পাসওয়ার্ড লিখুন..."
                className="w-full bg-black/80 border border-purple-500/30 rounded-xl px-4 py-3 text-center text-sm font-bold text-white placeholder-white/30 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
              />

              {authError && (
                <div className="p-2.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>ভুল পাসওয়ার্ড! অনুগ্রহ করে সঠিক পাসওয়ার্ড দিন।</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-lg shadow-purple-500/20"
              >
                এডমিন লগইন করুন
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="space-y-6">
            
            {/* Admin Dedicated Direct Link Box */}
            <div className="p-4 rounded-2xl bg-[#0e1426] border border-cyan-500/30 flex flex-wrap items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span>এডমিন প্যানেলের গোপন ডাইরেক্ট লিঙ্ক (SECRET ADMIN URL):</span>
                  </h3>
                  <p className="text-[11px] font-mono text-cyan-300 break-all select-all">
                    {adminDirectUrl}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={copyAdminLink}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-bold text-white flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
                <span>{copiedLink ? 'লিঙ্ক কপি হয়েছে' : 'লিঙ্ক কপি করুন'}</span>
              </button>
            </div>

            {/* Quick Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-400">পেন্ডিং পেমেন্ট</span>
                <div className="text-2xl font-black text-amber-300">{pendingCount} টি</div>
                <p className="text-[10px] text-white/50">যাচাইয়ের অপেক্ষায়</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e1426] border border-emerald-500/20 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">এপ্রুভড সাবস্ক্রাইবার</span>
                <div className="text-2xl font-black text-emerald-300">{approvedCount} জন</div>
                <p className="text-[10px] text-white/50">PRO এক্সেস পেয়েছে</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e1426] border border-cyan-500/20 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-400">মোট আর্নিং (ইনকাম)</span>
                <div className="text-2xl font-black text-cyan-300">৳{totalRevenue}</div>
                <p className="text-[10px] text-white/50">বিকাশ / নগদ / রকেট</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0e1426] border border-indigo-500/20 space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-400">ফ্রি লিমিট সেটআপ</span>
                <div className="text-2xl font-black text-indigo-300">{formSettings.freeLimit} টি</div>
                <p className="text-[10px] text-white/50">প্রতি ইউজারের জন্য</p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3 font-bold text-xs">
              {[
                { id: 'overview', label: '📊 ওভারভিউ', icon: Zap },
                { id: 'settings', label: '⚙️ ব্র্যান্ডিং ও প্রাইসিং', icon: Settings },
                { id: 'payments', label: `💳 পেমেন্ট রিকোয়েস্ট (${pendingCount})`, icon: CreditCard },
                { id: 'pro_users', label: '👑 PRO ইউজার যোগ করুন', icon: Crown },
                { id: 'ai_prompts', label: '🤖 জেমিনি এআই প্রম্পট', icon: Sparkles },
                { id: 'ads', label: '📢 এডভার্টাইজমেন্ট (Ads)', icon: DollarSign },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2.5 rounded-xl transition-all border flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-purple-400 shadow-lg shadow-purple-500/20'
                        : 'bg-[#0e1426] hover:bg-white/10 border-white/10 text-white/70'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-4 text-xs text-white/80">
                <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <span>জেমিনি ভয়েস এআই — ইনফিনিটি সিরিজ এডমিন সামারি</span>
                </h3>
                <p className="leading-relaxed">
                  অভিনন্দন! আপনার জেমিনি ভয়েস এআই ওয়েবসাইটটি এখন <strong>Infinity Series</strong> এডমিন কন্ট্রোল সহ প্রস্তুত। আপনি এই এডমিন প্যানেল থেকে ওয়েবসাইটের যেকোনো নাম, ফ্রি লিমিট, বিকাশ/নগদ/রকেট নম্বর, সাবস্ক্রিপশন প্ল্যানের দাম এবং বিজ্ঞাপনের সেটিংস রিয়েলটাইমে পরিবর্তন করতে পারবেন।
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                    <h4 className="font-bold text-cyan-300">বর্তমান লাইভ ওয়ালেট নম্বরসমূহ:</h4>
                    <ul className="space-y-1 font-mono text-[11px]">
                      <li>bKash Personal: <strong className="text-pink-400">{formSettings.bkashNumber}</strong></li>
                      <li>Nagad Personal: <strong className="text-orange-400">{formSettings.nagadNumber}</strong></li>
                      <li>Rocket Personal: <strong className="text-purple-400">{formSettings.rocketNumber}</strong></li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2">
                    <h4 className="font-bold text-cyan-300">বর্তমান সাবস্ক্রিপশন প্রাইসিং:</h4>
                    <ul className="space-y-1 text-[11px]">
                      <li>ফ্রি লিমিট: <strong>{formSettings.freeLimit} টি ভয়েস জেনারেশন</strong></li>
                      <li>মাসিক প্যাকেজ: <strong>৳{formSettings.monthlyPrice} / মাস</strong></li>
                      <li>বার্ষিক প্যাকেজ: <strong>৳{formSettings.yearlyPrice} / বছর</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BRANDING & PRICING SETTINGS */}
            {activeTab === 'settings' && (
              <form onSubmit={handleSaveSettings} className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2">
                  ১. ওয়েবসাইট ব্র্যান্ডিং ও এনাউন্সমেন্ট টেক্সট
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/80">ওয়েবসাইটের নাম (Site Title):</label>
                    <input
                      type="text"
                      value={formSettings.siteName}
                      onChange={(e) => setFormSettings({ ...formSettings, siteName: e.target.value })}
                      className="w-full bg-black/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/80">সাবটাইটেল (Tagline):</label>
                    <input
                      type="text"
                      value={formSettings.siteTagline}
                      onChange={(e) => setFormSettings({ ...formSettings, siteTagline: e.target.value })}
                      className="w-full bg-black/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-white/80">টপ এনাউন্সমেন্ট নোটিশ বার (Announcement Notice):</label>
                  <input
                    type="text"
                    value={formSettings.siteAnnouncement}
                    onChange={(e) => setFormSettings({ ...formSettings, siteAnnouncement: e.target.value })}
                    className="w-full bg-black/80 border border-cyan-500/30 rounded-xl px-3.5 py-2.5 text-xs text-cyan-300 font-bold"
                  />
                </div>

                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2 pt-2">
                  ২. ফ্রি লিমিট ও সাবস্ক্রিপশন প্রাইসিং
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/80">ফ্রি লিমিট (কতটি ভয়েস ফ্রি পাবে):</label>
                    <input
                      type="number"
                      value={formSettings.freeLimit}
                      onChange={(e) => setFormSettings({ ...formSettings, freeLimit: parseInt(e.target.value) || 10 })}
                      className="w-full bg-black/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/80">মাসিক প্ল্যান প্রাইস (টাকা ৳):</label>
                    <input
                      type="number"
                      value={formSettings.monthlyPrice}
                      onChange={(e) => setFormSettings({ ...formSettings, monthlyPrice: parseInt(e.target.value) || 199 })}
                      className="w-full bg-black/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-white/80">বার্ষিক প্ল্যান প্রাইস (টাকা ৳):</label>
                    <input
                      type="number"
                      value={formSettings.yearlyPrice}
                      onChange={(e) => setFormSettings({ ...formSettings, yearlyPrice: parseInt(e.target.value) || 1499 })}
                      className="w-full bg-black/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white font-bold"
                    />
                  </div>
                </div>

                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2 pt-2">
                  ৩. মোবাইল ব্যাংকিং পার্সোনাল নম্বরসমূহ (পেমেন্ট গ্রহনের জন্য)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-pink-400">bKash Personal Number:</label>
                    <input
                      type="text"
                      value={formSettings.bkashNumber}
                      onChange={(e) => setFormSettings({ ...formSettings, bkashNumber: e.target.value })}
                      className="w-full bg-black/80 border border-pink-500/30 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-orange-400">Nagad Personal Number:</label>
                    <input
                      type="text"
                      value={formSettings.nagadNumber}
                      onChange={(e) => setFormSettings({ ...formSettings, nagadNumber: e.target.value })}
                      className="w-full bg-black/80 border border-orange-500/30 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-purple-400">Rocket Personal Number:</label>
                    <input
                      type="text"
                      value={formSettings.rocketNumber}
                      onChange={(e) => setFormSettings({ ...formSettings, rocketNumber: e.target.value })}
                      className="w-full bg-black/80 border border-purple-500/30 rounded-xl px-3.5 py-2.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2 pt-2">
                  ৪. এডমিন পাসওয়ার্ড পরিবর্তন
                </h3>

                <div className="max-w-xs space-y-1.5">
                  <label className="text-xs font-bold text-white/80">পাসওয়ার্ড পরিবর্তন করুন:</label>
                  <input
                    type="text"
                    value={formSettings.adminPassword}
                    onChange={(e) => setFormSettings({ ...formSettings, adminPassword: e.target.value })}
                    className="w-full bg-black/80 border border-cyan-500/40 rounded-xl px-3.5 py-2.5 text-xs font-mono text-cyan-300 font-bold"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-black text-sm uppercase tracking-wider hover:opacity-95 transition-all shadow-xl shadow-purple-500/20"
                >
                  সেটিংস সেভ ও আপডেট করুন
                </button>
              </form>
            )}

            {/* TAB 3: PAYMENT REQUESTS */}
            {activeTab === 'payments' && (
              <div className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2">
                  গ্রাহকদের জমাকৃত পেমেন্ট রিকোয়েস্টের তালিকা ({paymentRequests.length} টি)
                </h3>

                {paymentRequests.length === 0 ? (
                  <div className="text-center py-12 text-xs text-white/40">
                    এখনও কোনো পেমেন্ট রিকোয়েস্ট জমা হয়নি।
                  </div>
                ) : (
                  <div className="space-y-3">
                    {paymentRequests.map((req) => (
                      <div
                        key={req.id}
                        className="p-4 rounded-xl bg-black/60 border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs"
                      >
                        <div className="space-y-1">
                          <div className="font-bold text-white flex items-center gap-2">
                            <span className="text-sm text-cyan-300 font-mono">{req.phone}</span>
                            <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded font-mono font-bold">
                              {req.method}
                            </span>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-mono font-bold">
                              ৳{req.amount} ({req.packageType === 'monthly' ? 'মাসিক' : 'বার্ষিক'})
                            </span>
                          </div>

                          <div className="text-[11px] text-white/70 font-mono">
                            TrxID: <strong className="text-amber-300">{req.trxId}</strong> • তারিখ: {req.date}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {req.status === 'pending' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onApprovePayment(req.id)}
                                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs transition-colors shadow-lg"
                              >
                                এপ্রুভ করুন (PRO দিন)
                              </button>
                              <button
                                type="button"
                                onClick={() => onRejectPayment(req.id)}
                                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors"
                              >
                                বাতিল
                              </button>
                            </>
                          ) : (
                            <span
                              className={`px-3 py-1 rounded-lg text-xs font-extrabold uppercase ${
                                req.status === 'approved'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                              }`}
                            >
                              {req.status === 'approved' ? '✅ এপ্রুভড' : '❌ বাতিল'}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: MANUAL PRO USER ADDITION */}
            {activeTab === 'pro_users' && (
              <div className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-6">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2">
                  ম্যানুয়ালি কোনো গ্রাহককে PRO Unlimited পারমিশন দিন
                </h3>

                <p className="text-xs text-white/70">
                  যদি কেউ ক্যাশ টাকা পে করে বা আপনি কাউকে ম্যানুয়ালি ফ্রিতে আনলিমিটেড ভয়েস সার্ভিস দিতে চান, নিচে তার মোবাইল নম্বর লিখুন।
                </p>

                <form onSubmit={handleAddManualPro} className="flex flex-wrap items-center gap-3 max-w-md">
                  <input
                    type="text"
                    required
                    placeholder="017XXXXXXXX"
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    className="flex-1 bg-black/80 border border-cyan-500/30 rounded-xl px-4 py-3 text-xs text-white placeholder-white/30 font-bold focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider hover:opacity-90 shadow-lg"
                  >
                    PRO আনলিমিটেড এক্টিভ করুন
                  </button>
                </form>
              </div>
            )}

            {/* TAB 5: AI PROMPTS CUSTOMIZER */}
            {activeTab === 'ai_prompts' && (
              <div className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-4">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-purple-400 border-b border-white/10 pb-2">
                  জেমিনি এআই ভয়েস কাস্টম প্রম্পট ইনস্ট্রাকশন
                </h3>

                <p className="text-xs text-white/70">
                  নিচের টেক্সট ফিল্ড থেকে আপনি জেমিনি এআই-এর আঞ্চলিক উচ্চারণ তৈরির সিস্টেম প্রম্পট পরিবর্তন বা টিউন করতে পারেন।
                </p>

                <textarea
                  rows={4}
                  value={
                    formSettings.customPromptInstruction ||
                    'natural, energetic, clear Bangladeshi speaker with authentic local district dialect and traditional expression'
                  }
                  onChange={(e) =>
                    setFormSettings({ ...formSettings, customPromptInstruction: e.target.value })
                  }
                  className="w-full bg-black/80 border border-purple-500/30 rounded-xl p-3 text-xs text-cyan-300 font-mono leading-relaxed"
                />

                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs"
                >
                  প্রম্পট সেভ করুন
                </button>
              </div>
            )}

            {/* TAB 6: ADS NETWORK CONTROL */}
            {activeTab === 'ads' && (
              <div className="p-6 rounded-2xl bg-[#0e1426] border border-purple-500/20 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/60 border border-white/10">
                  <div>
                    <h4 className="text-sm font-bold text-white">গুগল এডসেন্স / ব্যানার বিজ্ঞাপন এনাবল</h4>
                    <p className="text-xs text-white/50">
                      ওয়েবসাইটে এড ব্যানার চালু বা বন্ধ করার জন্য টগল সুইচ চাপুন।
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const updated = { ...formSettings, enableAds: !formSettings.enableAds };
                      setFormSettings(updated);
                      onUpdateSettings(updated);
                    }}
                    className="p-1 text-cyan-400 hover:scale-110 transition-transform"
                  >
                    {formSettings.enableAds ? (
                      <ToggleRight className="w-12 h-12 text-cyan-400" />
                    ) : (
                      <ToggleLeft className="w-12 h-12 text-white/30" />
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};
