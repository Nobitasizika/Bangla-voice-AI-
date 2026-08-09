import React, { useState } from 'react';
import { X, Lock, Settings, Users, DollarSign, Check, ShieldAlert, ToggleLeft, ToggleRight, Trash2, PlusCircle, CheckCircle, RefreshCw } from 'lucide-react';
import { AdminSettings, PaymentRequest } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AdminSettings;
  onUpdateSettings: (newSettings: AdminSettings) => void;
  paymentRequests: PaymentRequest[];
  onApprovePayment: (id: string) => void;
  onRejectPayment: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  paymentRequests,
  onApprovePayment,
  onRejectPayment,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState(false);

  const [formSettings, setFormSettings] = useState<AdminSettings>(settings);
  const [activeTab, setActiveTab] = useState<'settings' | 'requests' | 'ads'>('settings');

  if (!isOpen) return null;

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
    alert('এডমিন সেটিংস সফলভাবে আপডেট হয়েছে!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-3xl bg-[#0b0f19] border border-purple-500/30 rounded-2xl p-6 sm:p-8 text-white shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">এডমিন প্যানেল (ADMIN CONTROL)</h2>
              <p className="text-xs text-white/50">জেমিনি ভয়েস এআই ওয়েবসাইট ও সাবস্ক্রিপশন ম্যানেজমেন্ট</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* Password Authentication Form */
          <form onSubmit={handleLogin} className="max-w-md mx-auto py-8 space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">এডমিন পাসওয়ার্ড দিন</h3>
            <p className="text-xs text-white/60">
              ডিফল্ট পাসওয়ার্ড: <code className="bg-white/10 px-2 py-0.5 rounded text-cyan-400 font-mono">admin</code>
            </p>

            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="পাসওয়ার্ড লিখুন..."
              className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-center text-white focus:outline-none focus:border-purple-500"
            />

            {authError && (
              <p className="text-xs font-bold text-red-400">ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              লগইন করুন
            </button>
          </form>
        ) : (
          /* Authenticated Dashboard */
          <div className="space-y-6">
            {/* Tabs */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'settings'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                ⚙️ সাধারণ সেটিংস
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('requests')}
                className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'requests'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                <span>💳 পেমেন্ট রিকোয়েস্ট</span>
                {paymentRequests.filter((r) => r.status === 'pending').length > 0 && (
                  <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {paymentRequests.filter((r) => r.status === 'pending').length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('ads')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeTab === 'ads'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white'
                    : 'bg-white/5 text-white/60 hover:text-white'
                }`}
              >
                📢 এড নেটওয়ার্ক (Ads)
              </button>
            </div>

            {/* TAB 1: GENERAL SETTINGS */}
            {activeTab === 'settings' && (
              <form onSubmit={handleSaveSettings} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Free Generations Limit */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">
                      ফ্রি লিমিট (কতগুলো ভয়েস ফ্রি পাবে):
                    </label>
                    <input
                      type="number"
                      value={formSettings.freeLimit}
                      onChange={(e) =>
                        setFormSettings({ ...formSettings, freeLimit: parseInt(e.target.value) || 10 })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>

                  {/* Monthly Subscription Price */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">
                      মাসিক সাবস্ক্রিপশন মূল্য (টাকা):
                    </label>
                    <input
                      type="number"
                      value={formSettings.monthlyPrice}
                      onChange={(e) =>
                        setFormSettings({ ...formSettings, monthlyPrice: parseInt(e.target.value) || 199 })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>

                  {/* Yearly Subscription Price */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">
                      বার্ষিক সাবস্ক্রিপশন মূল্য (টাকা):
                    </label>
                    <input
                      type="number"
                      value={formSettings.yearlyPrice}
                      onChange={(e) =>
                        setFormSettings({ ...formSettings, yearlyPrice: parseInt(e.target.value) || 1499 })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white"
                    />
                  </div>

                  {/* Admin Password */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-white/80">
                      এডমিন পাসওয়ার্ড পরিবর্তন:
                    </label>
                    <input
                      type="text"
                      value={formSettings.adminPassword}
                      onChange={(e) =>
                        setFormSettings({ ...formSettings, adminPassword: e.target.value })
                      }
                      className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-cyan-400"
                    />
                  </div>
                </div>

                {/* Mobile Wallet Numbers */}
                <div className="pt-3 border-t border-white/10 space-y-3">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-400">
                    মোবাইল ব্যাংকিং নম্বরসমূহ (পেমেন্ট গ্রহনের জন্য):
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-pink-400">bKash Personal:</label>
                      <input
                        type="text"
                        value={formSettings.bkashNumber}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, bkashNumber: e.target.value })
                        }
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-orange-400">Nagad Personal:</label>
                      <input
                        type="text"
                        value={formSettings.nagadNumber}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, nagadNumber: e.target.value })
                        }
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-purple-400">Rocket Personal:</label>
                      <input
                        type="text"
                        value={formSettings.rocketNumber}
                        onChange={(e) =>
                          setFormSettings({ ...formSettings, rocketNumber: e.target.value })
                        }
                        className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  সেটিংস সেভ করুন
                </button>
              </form>
            )}

            {/* TAB 2: PAYMENT REQUESTS */}
            {activeTab === 'requests' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-white/80">
                  গ্রাহকদের পেমেন্ট ট্রানজেকশন তালিকা ({paymentRequests.length} টি):
                </h4>

                {paymentRequests.length === 0 ? (
                  <div className="text-center py-8 text-xs text-white/40">
                    এখনও কোনো পেমেন্ট রিকোয়েস্ট জমা হয়নি।
                  </div>
                ) : (
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {paymentRequests.map((req) => (
                      <div
                        key={req.id}
                        className="p-3.5 rounded-xl bg-black/60 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="font-bold text-white flex items-center gap-2">
                            <span>{req.phone}</span>
                            <span className="text-[10px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded font-mono">
                              {req.method}
                            </span>
                            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded font-mono">
                              ৳{req.amount} ({req.packageType === 'monthly' ? 'মাসিক' : 'বার্ষিক'})
                            </span>
                          </div>
                          <div className="text-[10px] text-white/60 font-mono">
                            TrxID: <span className="text-amber-300 font-bold">{req.trxId}</span> • {req.date}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {req.status === 'pending' ? (
                            <>
                              <button
                                onClick={() => onApprovePayment(req.id)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] transition-colors"
                              >
                                এপ্রুভ করুন
                              </button>
                              <button
                                onClick={() => onRejectPayment(req.id)}
                                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] transition-colors"
                              >
                                বাতিল
                              </button>
                            </>
                          ) : (
                            <span
                              className={`px-3 py-1 rounded text-[10px] font-bold uppercase ${
                                req.status === 'approved'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                              }`}
                            >
                              {req.status === 'approved' ? 'এপ্রুভড' : 'বাতিল করা হয়েছে'}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: ADS SETTINGS */}
            {activeTab === 'ads' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-black/60 border border-white/10">
                  <div>
                    <h4 className="text-sm font-bold text-white">বিজ্ঞাপন চালু / বন্ধ রাখুন</h4>
                    <p className="text-xs text-white/50">
                      গুগল এডসেন্স বা অন্যান্য এড নেটওয়ার্কের ব্যানার ওয়েবসাইটে প্রদর্শন করবেন কিনা।
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const updated = { ...formSettings, enableAds: !formSettings.enableAds };
                      setFormSettings(updated);
                      onUpdateSettings(updated);
                    }}
                    className="p-1 rounded-full text-cyan-400 hover:scale-110 transition-transform"
                  >
                    {formSettings.enableAds ? (
                      <ToggleRight className="w-10 h-10 text-cyan-400" />
                    ) : (
                      <ToggleLeft className="w-10 h-10 text-white/30" />
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-xs text-white/70 space-y-2">
                  <h5 className="font-bold text-white">গুগল এডসেন্স / এড নেটওয়ার্ক ইন্টিগ্রেশন নোট:</h5>
                  <p>
                    ভবিষ্যতে এডসেন্স বা অন্য যেকোনো এড নেটওয়ার্ক কোড লাগানোর জন্য ওয়েবসাইটে একাধিক Banner placeholder স্পেস রেডি রাখা আছে। `AdBanner.tsx` ফাইলে এড কোড দিলেই অটো চালু হয়ে যাবে।
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
