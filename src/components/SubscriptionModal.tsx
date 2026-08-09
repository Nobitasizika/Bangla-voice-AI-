import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Sparkles, AlertTriangle, Send } from 'lucide-react';
import { AdminSettings, PaymentRequest } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  adminSettings: AdminSettings;
  remainingGenerations: number;
  onSubmitPayment: (payment: Omit<PaymentRequest, 'id' | 'status' | 'date'>) => void;
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({
  isOpen,
  onClose,
  adminSettings,
  remainingGenerations,
  onSubmitPayment,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Rocket'>('bKash');
  const [phone, setPhone] = useState('');
  const [trxId, setTrxId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const getNumberForMethod = () => {
    if (paymentMethod === 'bKash') return adminSettings.bkashNumber;
    if (paymentMethod === 'Nagad') return adminSettings.nagadNumber;
    return adminSettings.rocketNumber;
  };

  const amount = selectedPlan === 'monthly' ? adminSettings.monthlyPrice : adminSettings.yearlyPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !trxId) return;

    onSubmitPayment({
      phone,
      method: paymentMethod,
      trxId,
      packageType: selectedPlan,
      amount,
    });

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-xl bg-[#0e1320] border border-cyan-500/30 rounded-2xl p-6 sm:p-8 text-white shadow-2xl space-y-6 overflow-hidden">
        {/* Gemini Background Accent Glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-400 opacity-20 blur-3xl rounded-full pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-extrabold text-[11px] uppercase tracking-wider shadow-lg">
            <Sparkles className="w-3.5 h-3.5" />
            <span>জেমিনি প্রিমিয়াম সাবস্ক্রিপশন</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white">
            আনলিমিটেড ভয়েস জেনারেটর প্যাকেজ
          </h2>
          <p className="text-xs text-white/70 font-medium">
            বিকাশ, নগদ বা রকেটের মাধ্যমে টাকা পাঠিয়েই সাথে সাথে পেয়ে যান আনলিমিটেড ৬৪ জেলার ভয়েস সার্ভিস।
          </p>
        </div>

        {remainingGenerations <= 0 && !submitted && (
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <span>আপনার ফ্রি লিমিট শেষ হয়ে গেছে। আনলিমিটেড ব্যবহার করতে নিচের যেকোনো একটি সাবস্ক্রিপশন প্ল্যান বেছে নিন।</span>
          </div>
        )}

        {submitted ? (
          <div className="text-center space-y-4 py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">পেমেন্ট রিকোয়েস্ট জমা হয়েছে!</h3>
              <p className="text-xs text-white/70">
                এডমিন প্যানেল থেকে আপনার TrxID ({trxId}) ভেরিফাই করে ১-১০ মিনিটের মধ্যে আপনার একাউন্ট এক্টিভ করে দেওয়া হবে।
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 font-bold text-white text-xs hover:opacity-90 transition-opacity"
            >
              বন্ধ করুন
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Plan Selector */}
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setSelectedPlan('monthly')}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedPlan === 'monthly'
                    ? 'bg-gradient-to-br from-indigo-900/60 to-purple-900/60 border-cyan-400 ring-2 ring-cyan-400/50'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">মাসিক প্ল্যান</span>
                <div className="text-xl font-black text-white mt-1">৳{adminSettings.monthlyPrice} <span className="text-xs text-white/50 font-normal">/মাস</span></div>
                <p className="text-[11px] text-white/60 mt-1">৩০ দিন আনলিমিটেড ভয়েস জেনারেশন</p>
              </div>

              <div
                onClick={() => setSelectedPlan('yearly')}
                className={`p-4 rounded-xl border cursor-pointer transition-all relative overflow-hidden ${
                  selectedPlan === 'yearly'
                    ? 'bg-gradient-to-br from-indigo-900/60 to-purple-900/60 border-cyan-400 ring-2 ring-cyan-400/50'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="absolute top-2 right-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  সেরা সেভ
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 font-mono">বার্ষিক প্ল্যান</span>
                <div className="text-xl font-black text-white mt-1">৳{adminSettings.yearlyPrice} <span className="text-xs text-white/50 font-normal">/বছর</span></div>
                <p className="text-[11px] text-white/60 mt-1">৩৬৫ দিন আনলিমিটেড সার্ভিস</p>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-white/80">
                পেমেন্ট মেথড নির্বাচন করুন:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'bKash', color: 'bg-pink-600/20 border-pink-500/50 text-pink-400' },
                  { id: 'Nagad', color: 'bg-orange-600/20 border-orange-500/50 text-orange-400' },
                  { id: 'Rocket', color: 'bg-purple-600/20 border-purple-500/50 text-purple-400' },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`py-2.5 rounded-lg font-black text-xs border transition-all ${
                      paymentMethod === method.id
                        ? `${method.color} ring-2 ring-white/20 shadow-lg`
                        : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {method.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Number Instructions */}
            <div className="p-3.5 rounded-xl bg-black/60 border border-cyan-500/30 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-white/70 font-medium">
                  {paymentMethod} Personal / Send Money নম্বর:
                </span>
                <span className="font-mono font-black text-cyan-400 text-sm select-all">
                  {getNumberForMethod()}
                </span>
              </div>
              <p className="text-[10px] text-white/50">
                *উপরের নম্বরে <strong className="text-white">৳{amount}</strong> সেন্ড মানি (Send Money) করুন এবং নিচে আপনার নম্বর ও TrxID দিন।
              </p>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-white/80 mb-1">
                  আপনার পার্সোনাল মোবাইল নম্বর:
                </label>
                <input
                  type="text"
                  required
                  placeholder="017XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-white/80 mb-1">
                  ট্রানজেকশন আইডি (TrxID):
                </label>
                <input
                  type="text"
                  required
                  placeholder="8X92KJ319"
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 text-black font-black text-sm uppercase tracking-wider hover:opacity-95 transition-opacity shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4 text-black" />
              <span>পেমেন্ট কনফার্ম করুন (৳{amount})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
