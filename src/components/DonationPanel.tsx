import React, { useState } from 'react';
import { Heart, QrCode, Check, Copy, HelpCircle, Edit2, ShieldCheck, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DonationPanel() {
  const [amount, setAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  
  // Client-configurable settings (loaded with default facts from Page 7 / tazmahal18@oksbi)
  const [upiId, setUpiId] = useState<string>('tazmahal18@oksbi');
  const [accountName, setAccountName] = useState<string>('Soulrays Social Foundation');
  const [isConfiguring, setIsConfiguring] = useState<boolean>(false);
  
  const [copied, setCopied] = useState<boolean>(false);
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [donorPhone, setDonorPhone] = useState<string>('');
  const [step, setStep] = useState<'details' | 'payment'>('details');

  const presets = [500, 1000, 2500, 5000];

  const handlePresetSelect = (value: number) => {
    setAmount(value);
    setIsCustom(false);
  };

  const handleCustomChange = (val: string) => {
    setCustomAmount(val);
    const parsed = parseInt(val);
    if (!isNaN(parsed) && parsed > 0) {
      setAmount(parsed);
    } else {
      setAmount(0);
    }
  };

  const getUpiUrl = () => {
    const finalAmount = amount > 0 ? amount : 1000;
    const notes = encodeURIComponent('Donation to Soulrays Social Foundation');
    const name = encodeURIComponent(accountName);
    return `upi://pay?pa=${upiId}&pn=${name}&am=${finalAmount}&cu=INR&tn=${notes}`;
  };

  const getQrCodeUrl = () => {
    const upiPayload = getUpiUrl();
    return `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(upiPayload)}&color=064e3b&qzone=2`;
  };

  const copyUpiId = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;
    setStep('payment');
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12" id="donation-panel-card">
      
      {/* Left Column: Context and Interactive Controls */}
      <div className="p-6 sm:p-10 md:col-span-7 flex flex-col justify-between bg-emerald-50/10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-amber-600 fill-amber-600 animate-pulse" id="heart-accent" />
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Empower Rural Assam</span>
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-bold text-emerald-950 font-display tracking-tight leading-none mb-4">
            Dignity, Health, and Hope starts with your support
          </h3>
          
          <p className="text-sm text-gray-700 leading-relaxed mb-6">
            Soulrays Social Foundation is a registered Section 8 non-profit (incorporated 2025). Your generosity directly funds healthcare check-ups, children's nutrition meals, computer literacy classes, and dignity weddings for below-poverty-line families.
          </p>

          <AnimatePresence mode="wait">
            {step === 'details' ? (
              <motion.form 
                key="details-form"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleNextStep}
                className="space-y-4"
              >
                {/* Donor details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Gaurav Haldar"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="name@example.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Phone Number (with WhatsApp)</label>
                    <input 
                      type="tel" 
                      placeholder="+91 XXXXX XXXXX"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-emerald-700 bg-white"
                    />
                  </div>
                  
                  {/* Select Preset Amounts */}
                  <div>
                    <label className="block text-xs font-bold text-emerald-900 mb-1">Select Contribution</label>
                    <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                      {presets.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handlePresetSelect(val)}
                          className={`py-2 px-1 rounded-xl border text-center transition-all ${
                            !isCustom && amount === val
                              ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                              : 'bg-white text-emerald-900 border-gray-200 hover:border-emerald-700'
                          }`}
                        >
                          ₹{val.toLocaleString('en-IN')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Custom Amount Field */}
                <div className="bg-white p-3.5 rounded-2xl border border-gray-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustom(true);
                      setAmount(0);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 ${
                      isCustom ? 'bg-amber-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Custom Amount
                  </button>
                  {isCustom ? (
                    <div className="relative w-full">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">₹</span>
                      <input
                        type="number"
                        required
                        placeholder="Enter other amount"
                        value={customAmount}
                        onChange={(e) => handleCustomChange(e.target.value)}
                        className="w-full pl-7 pr-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-emerald-700 bg-gray-50"
                      />
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500 font-medium italic">
                      Contributing: <strong className="text-emerald-800 not-italic font-bold">₹{amount.toLocaleString('en-IN')}</strong>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 mt-4"
                >
                  Proceed to QR Payment (₹{amount > 0 ? amount.toLocaleString('en-IN') : '1,000'})
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="payment-screen"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/60 text-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-emerald-800 font-semibold">Donor Receipt Name</span>
                    <span className="text-xs text-amber-700 font-bold uppercase">Section 80G Tax Exemption Eligible</span>
                  </div>
                  <h4 className="font-bold text-gray-900">{donorName} <span className="text-gray-500 font-normal">({donorEmail})</span></h4>
                  
                  <div className="border-t border-dashed border-emerald-200/50 mt-3 pt-3 flex justify-between items-center">
                    <p className="text-xs font-semibold text-gray-700">Selected Contribution</p>
                    <p className="text-lg font-extrabold text-emerald-900">₹{amount.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => setStep('details')}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition-all"
                  >
                    ← Change details or amount
                  </button>
                </div>

                {/* Mobile Pay Directly Link */}
                <div className="block md:hidden pt-2">
                  <a
                    href={getUpiUrl()}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-center"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    Pay Instantly via UPI App
                  </a>
                  <p className="text-[10px] text-gray-500 text-center mt-1.5 leading-normal">
                    Opens GPay, PhonePe, BHIM, or Paytm directly on your phone.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Client configuration section (to fulfill user's requirement to be editable by client) */}
        <div className="mt-8 border-t border-gray-100 pt-5">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsConfiguring(!isConfiguring)}
              className="text-xs font-semibold text-gray-500 hover:text-emerald-800 flex items-center gap-1 transition-all"
            >
              <Edit2 className="w-3 h-3" />
              {isConfiguring ? "Hide Client UPI Setup" : "Client Settings: Configure UPI ID"}
            </button>
            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Secure QR Generation
            </div>
          </div>

          <AnimatePresence>
            {isConfiguring && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden mt-3 bg-gray-50 p-3.5 rounded-xl border border-gray-200 text-xs space-y-3"
              >
                <p className="font-semibold text-gray-700">
                  🔧 Client Integration Settings (Set your real NGO credentials here):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-0.5">UPI ID (e.g. tazmahal18@oksbi)</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-0.5">Display / Account Name</label>
                    <input
                      type="text"
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 leading-normal">
                  *Changes here instantly update the live QR Code and payment deep-links for tests. These default values are loaded from page 7.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Column: Dynamic QR Code Presentation */}
      <div className="p-8 md:col-span-5 bg-gradient-to-br from-emerald-900 to-emerald-950 text-white flex flex-col items-center justify-center relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none"></div>
        
        <div className="relative text-center z-10 w-full flex flex-col items-center">
          
          {/* Header */}
          <div className="flex items-center gap-1.5 bg-emerald-850 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6 border border-emerald-800">
            <QrCode className="w-3.5 h-3.5 text-amber-500" />
            Scan to Pay via any UPI App
          </div>

          {/* QR Display container */}
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-emerald-800/20 max-w-[240px] md:max-w-none w-full flex flex-col items-center">
            {amount > 0 ? (
              <img
                src={getQrCodeUrl()}
                alt={`UPI QR Code for ₹${amount}`}
                className="w-48 h-48 sm:w-56 sm:h-56 select-none bg-white"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-48 h-48 sm:w-56 sm:h-56 flex flex-col items-center justify-center bg-gray-50 text-emerald-800 rounded-xl p-4">
                <HelpCircle className="w-10 h-10 text-amber-500 animate-bounce mb-2" />
                <p className="text-xs font-bold text-center">Please select or enter a donation amount</p>
              </div>
            )}
            
            <div className="mt-3 flex items-center justify-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 animate-pulse"></span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Secure Payload</span>
            </div>
          </div>

          {/* Amount Display */}
          <div className="mt-5 text-center">
            <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-bold font-sans">
              Dynamic UPI Intent
            </p>
            <p className="text-3xl font-extrabold text-amber-400 font-display mt-0.5">
              ₹{amount > 0 ? amount.toLocaleString('en-IN') : '1,000'}
            </p>
          </div>

          {/* UPI Copy Action Panel */}
          <div className="mt-6 w-full max-w-[280px] bg-emerald-950/60 p-3 rounded-xl border border-emerald-800/40 text-left">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold">UPI VPA Address</p>
                <p className="text-xs font-bold font-mono text-emerald-100 truncate max-w-[170px]">{upiId}</p>
              </div>
              <button
                onClick={copyUpiId}
                className="p-2 bg-emerald-800 hover:bg-emerald-700 rounded-lg transition-all text-emerald-200 hover:text-white"
                title="Copy UPI Address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-amber-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            
            <div className="flex gap-2 items-center text-[10px] text-emerald-300/80 mt-2 border-t border-emerald-900/40 pt-2 font-medium">
              <Landmark className="w-3 h-3 shrink-0 text-amber-500" />
              <span>Holder Name: <strong className="text-white font-semibold">{accountName}</strong></span>
            </div>
          </div>

          <p className="text-[10px] text-emerald-200/60 mt-4 leading-relaxed font-medium">
            *Eligible for provisionally registered tax benefits under Section 80G. Secure direct transfers.
          </p>
        </div>
      </div>
    </div>
  );
}
