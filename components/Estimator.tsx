/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, BUSINESS_INFO } from '../constants';
import { Smartphone, CheckCircle, Clock, Send, MessageSquare, AlertTriangle, ShieldCheck, Wrench } from 'lucide-react';

const Estimator: React.FC = () => {
  const [selectedBrand, setSelectedBrand] = useState<'Apple' | 'Samsung' | 'OnePlus' | 'iPad/Other'>('Apple');
  const [selectedModel, setSelectedModel] = useState('iPhone 15 Pro / Max');
  const [selectedIssue, setSelectedIssue] = useState('Screen Replacement');
  const [showSummary, setShowSummary] = useState(false);

  const brands = {
    Apple: [
      'iPhone 15 Pro / Max',
      'iPhone 15 / Plus',
      'iPhone 14 Pro / Max',
      'iPhone 14 / Plus',
      'iPhone 13 / Pro / Max',
      'iPhone 12 / Pro / Max',
      'iPhone 11 / Pro / Max',
      'iPhone SE / XR / XS'
    ],
    Samsung: [
      'Galaxy S24 / Ultra',
      'Galaxy S23 / Ultra',
      'Galaxy S22 / Ultra',
      'Galaxy A-Series / Note'
    ],
    OnePlus: [
      'OnePlus 12 / 12R',
      'OnePlus 11 / Pro',
      'OnePlus 10 / 9 Pro',
      'OnePlus Nord Series'
    ],
    'iPad/Other': [
      'iPad Pro (M1/M2/M4)',
      'iPad Air / Mini',
      'Google Pixel Pro',
      'Other Premium Smartphone'
    ]
  };

  const issues = [
    {
      name: 'Screen Replacement',
      time: '20 Minutes (Express)',
      costRange: 'Original-spec Calibrated display replacement',
      diagnostic: 'Requires dynamic laser touch calibration and TrueTone serial restoration.',
      warning: 'Cracked glass will slowly release microscopic shards. Avoid heavy touch pressure prior to repair.'
    },
    {
      name: 'Battery Replacement',
      time: '15 Minutes (Express)',
      costRange: 'Premium zero-cycle high-capacity cell swap',
      diagnostic: 'Includes state recalibration, iOS capacity reporting check, and clean thermal paste application.',
      warning: 'If battery is bloated or expanding, do not charge the device. Keep in a cool, safe area.'
    },
    {
      name: 'iOS Troubleshooting / Software Flashing',
      time: '30-45 Minutes',
      costRange: 'Safe recovery flashing and ROM updates',
      diagnostic: 'Includes recovery partition diagnostics, deep system backup focus, and bootloader error resets.',
      warning: 'Avoid trying to force restart repeatedly if trapped on bootloop. This can stress logic board memory.'
    },
    {
      name: 'Micro-Soldering / Hardware Repair',
      time: '1-3 Hours (Highly Technical)',
      costRange: 'Board-level IC repair under magnification',
      diagnostic: 'Microscopic inspection of Tristar charging ICs, audio codecs, and FPC terminals under 40x scope.',
      warning: 'Motherboard soldering requires specialized heating profiling to protect high-speed flash processors.'
    },
    {
      name: 'Data Recovery',
      time: '1-2 Days (Surgical Extraction)',
      costRange: 'Logical extraction and chip salvage',
      diagnostic: 'We use premium ultrasonic cleaning and direct-to-NAND reading for heavily liquid-damaged systems.',
      warning: 'Do not put a liquid-damaged phone in rice. Rice dust clogs ports and accelerates corrosion inside.'
    },
    {
      name: 'Port, Audio, or Speaker Cleaning',
      time: '15 Minutes',
      costRange: 'De-oxidization & sonic cleaning',
      diagnostic: 'Deep speaker grill sonic treatment, type-c debris clear, and high-quality oleophobic coating.',
      warning: 'Using sharp metal needles at home can easily puncture delicate internal speaker membranes.'
    }
  ];

  const handleBrandChange = (brand: 'Apple' | 'Samsung' | 'OnePlus' | 'iPad/Other') => {
    setSelectedBrand(brand);
    setSelectedModel(brands[brand][0]);
    setShowSummary(false);
  };

  const activeIssueDetails = issues.find(i => i.name === selectedIssue) || issues[0];

  // WhatsApp formatted string generator
  const getWhatsAppLink = () => {
    const text = `Hello Mohd Shariq bhai, I would like to book a luxury repair at Rayhan Software Downloading.
    
📱 Device: ${selectedBrand} ${selectedModel}
🔧 Required Service: ${selectedIssue}
🕒 Estimated Time: ${activeIssueDetails.time}

Please let me know if I can visit your shop at Royal Plaza, Lakdikapul today. Thank you!`;

    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`;
  };

  return (
    <section 
      id="estimator" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative brushed-lines"
    >
      <div className="absolute top-1/4 right-10 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#878681]/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            INTERACTIVE DIAGNOSTICS DECK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Configure Your Device <br />
            <span className="text-metallic font-semibold">& Simulate Diagnostic Solutions</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Configuration Terminal Box */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Inputs Columns */}
          <div className="lg:col-span-7 bg-[#121212]/90 border border-[#878681]/25 p-6 sm:p-8 rounded-2xl flex flex-col justify-between text-left space-y-6 shadow-2xl">
            
            <div className="space-y-6">
              {/* Step 1: Select Brand */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase font-bold block">
                  Step 1: Select Hardware Manufacturer
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {(['Apple', 'Samsung', 'OnePlus', 'iPad/Other'] as const).map((b) => (
                    <button
                      key={b}
                      onClick={() => handleBrandChange(b)}
                      className={`py-3 rounded text-xs font-bold font-mono tracking-wider transition-all uppercase ${
                        selectedBrand === b 
                          ? 'bg-white text-black border-white' 
                          : 'bg-[#1a1a19] text-[#878681] border border-[#878681]/15 hover:text-white hover:border-[#878681]/30'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Select Model */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase font-bold block">
                  Step 2: Select Specific Model
                </span>
                <div className="relative">
                  <select
                    value={selectedModel}
                    onChange={(e) => {
                      setSelectedModel(e.target.value);
                      setShowSummary(false);
                    }}
                    className="w-full bg-[#1a1a19] border border-[#878681]/25 rounded py-3.5 px-4 text-xs text-white focus:outline-none focus:border-white/50 transition-colors font-mono uppercase"
                  >
                    {brands[selectedBrand].map((model) => (
                      <option key={model} value={model} className="bg-[#0A0A0A] text-white">
                        {model}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 3: Select Issue */}
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase font-bold block">
                  Step 3: Select Core Issue Category
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {issues.map((iss) => (
                    <button
                      key={iss.name}
                      onClick={() => {
                        setSelectedIssue(iss.name);
                        setShowSummary(false);
                      }}
                      className={`p-4 rounded-xl text-left transition-all border ${
                        selectedIssue === iss.name
                          ? 'bg-[#1f1f1e] text-white border-white/50 shadow-md'
                          : 'bg-[#1a1a19] text-[#878681] border-[#878681]/15 hover:text-white hover:border-[#878681]/30'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Wrench className={`w-4 h-4 ${selectedIssue === iss.name ? 'text-[#C0C0C0]' : 'text-[#878681]'}`} />
                        <span className="text-xs font-bold uppercase tracking-wider block">
                          {iss.name.split(' / ')[0]}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#878681] block mt-1 font-mono">{iss.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Diagnostic Action Button */}
            <button
              onClick={() => setShowSummary(true)}
              className="w-full py-4 bg-[#F5F5F5] hover:bg-[#C0C0C0] text-[#0A0A0A] font-bold uppercase tracking-widest text-xs transition-colors rounded text-center block mt-4 font-sans"
            >
              Analyze & Run Calibration Preview
            </button>
          </div>

          {/* Right Summary Diagnostics Card */}
          <div className="lg:col-span-5 flex">
            <AnimatePresence mode="wait">
              {showSummary ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="w-full bg-[#121212]/90 border border-white/20 p-6 sm:p-8 rounded-2xl flex flex-col justify-between text-left relative shadow-2xl"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-[#878681]/15 pb-4">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <span className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">ANALYSIS REPORT</span>
                      </div>
                      <span className="text-[9px] font-mono text-[#878681] tracking-widest uppercase">LAB NO. 2</span>
                    </div>

                    {/* Configure specs summary */}
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-mono text-[#878681] tracking-widest">DEVICE CLASSIFICATION:</span>
                        <h4 className="text-base font-serif font-semibold text-white">
                          {selectedBrand} {selectedModel}
                        </h4>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-mono text-[#878681] tracking-widest">DIAGNOSTIC ISOLATION:</span>
                        <h4 className="text-base font-serif font-semibold text-metallic font-semibold">
                          {selectedIssue}
                        </h4>
                      </div>

                      {/* Estimated parameters */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#878681]/15">
                        <div className="space-y-1">
                          <span className="text-[8px] uppercase font-mono text-[#878681] tracking-wider block">REPAIR DURATION:</span>
                          <div className="flex items-center gap-1 text-white">
                            <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="text-xs font-mono font-bold uppercase">{activeIssueDetails.time}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[8px] uppercase font-mono text-[#878681] tracking-wider block">ESTIMATE VALUE:</span>
                          <span className="text-xs font-mono font-bold text-white block uppercase">VISIT FOR QUOTE</span>
                        </div>
                      </div>

                      {/* Technician Actions */}
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase font-mono text-[#878681] tracking-widest block">MASTER TECH ACTION PLAN:</span>
                        <p className="text-xs text-[#878681] leading-relaxed font-sans">
                          {activeIssueDetails.diagnostic}
                        </p>
                      </div>

                      {/* Critical Warning */}
                      <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/30 flex gap-3 text-left">
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono text-amber-300 font-bold uppercase tracking-wider block">TECH ADVISORY:</span>
                          <p className="text-[10px] text-[#878681] leading-relaxed">
                            {activeIssueDetails.warning}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking CTA linking to Whatsapp */}
                  <div className="space-y-3 pt-6 border-t border-[#878681]/15 mt-6">
                    <a
                      href={getWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-black font-bold uppercase tracking-widest text-xs transition-colors rounded text-center flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Book via WhatsApp Now</span>
                    </a>
                    
                    <span className="text-[9px] text-[#878681] text-center font-mono tracking-widest uppercase block">
                      Direct connection to Mohd Shariq
                    </span>
                  </div>
                </motion.div>
              ) : (
                <div className="w-full bg-[#121212]/40 border border-[#878681]/20 rounded-2xl flex flex-col justify-center items-center p-8 text-center min-h-[350px]">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#121212] to-[#252525] border border-[#878681]/35 flex items-center justify-center mb-6">
                    <Smartphone className="w-8 h-8 text-[#878681] animate-pulse" />
                  </div>
                  
                  <h3 className="text-lg font-serif font-medium text-white mb-2">
                    Awaiting Selection Parameters
                  </h3>
                  
                  <p className="text-xs text-[#878681] max-w-xs leading-relaxed">
                    Choose your device brand, model, and issue on the left, then trigger "Analyze & Run Calibration Preview" to generate a calibrated report.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Estimator;
