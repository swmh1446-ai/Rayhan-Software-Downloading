/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';
import { BUSINESS_INFO } from '../constants';
import { Smartphone, Send, MessageSquare, Phone, X, Bot, User, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'assistant',
      text: "Greetings from Rayhan Software Downloading. I am your specialized iOS & Smartphone Diagnostics Assistant, configured to analyze hardware and firmware faults. Please select your core symptom below or type your query:",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  // Symptom configurations for instant clicking
  const SYMPTOMS = [
    {
      label: 'iPhone trapped on Apple Logo bootloop',
      query: 'My iPhone is stuck on the Apple logo bootloop',
      response: `🔴 ISOLATION ASSESSMENT: iOS System Partition Interruption (Error 14 / bootloop freeze).
      
👉 RECOMMENDATION BY MOHD SHARIQ:
1. Do NOT try to repeatedly force-restart using hard keys; this stresses the NAND flash memory.
2. Do NOT restore using generic software; it can trigger deep device blocks or total data erasure.
3. Bring it to our Lakdikapul shop. We utilize certified logical DFU parsers to rebuild the iOS kernel partition while actively focusing on preserving your photos and ledger databases.

🕒 Estimated restoration time: 30-45 minutes.
🛠️ Sourcing: Safe firmware flashing tables.`
    },
    {
      label: 'Cracked ceramic shield / glass screen',
      query: 'I have a cracked phone screen',
      response: `🔴 ISOLATION ASSESSMENT: Outer glass structural failure with active digitizer risk.
      
👉 RECOMMENDATION BY MOHD SHARIQ:
1. If the touch is working, keep touch pressure light to avoid damaging the underlying OLED/Super Retina display cells.
2. Apply a thin piece of clear tape over the crack to prevent moisture, oil, and glass shards from getting into the polarizer.
3. Visit our lab at Royal Plaza. We will perform a laser assembly alignment and program TrueTone capabilities onto your new panel.

🕒 Estimated restoration time: 20 minutes (Express).
🛠️ Sourcing: Calibrated multi-point Super Retina components.`
    },
    {
      label: 'Degraded battery / Phone draining fast',
      query: 'My battery is draining extremely fast',
      response: `🔴 ISOLATION ASSESSMENT: Lithium-Ion cell capacity depletion or PMIC current leak.
      
👉 RECOMMENDATION BY MOHD SHARIQ:
1. Check Settings > Battery > Battery Health. If it is below 80% or shows "Service Required", replacement is critical to avoid system throttling.
2. If the back panel is swelling or hot, stop charging immediately to prevent physical motherboard bending.
3. We install zero-cycle high-density dual-cells calibrated directly with iOS health diagnostics.

🕒 Estimated restoration time: 15 minutes.
🛠️ Sourcing: High-density copper-calibrated battery cells.`
    },
    {
      label: 'Liquid immersion / Water damage',
      query: 'My phone fell in water',
      response: `🚨 EMERGENCY ADVISORY: Micro-corrosion risk on logic-board rails.
      
👉 IMMEDIATE DIRECT ACTIONS REQUIRED:
1. DO NOT turn the device on. Do NOT plug it into a charger.
2. Do NOT put the device in rice. Rice dust combines with water to form an abrasive paste that permanently shorts internal capacitors.
3. Keep the phone upright and bring it to our lab immediately. We will run it through a multi-stage heated isopropyl ultrasonic bath to completely strip minerals and salvage storage modules.

🕒 Estimated restoration time: Board cleaning takes 1-2 hours.
🛠️ Sourcing: Specialized chemical de-oxidization.`
    },
    {
      label: 'Phone not turning on / motherboard IC fail',
      query: 'My phone wont turn on at all',
      response: `🔴 ISOLATION ASSESSMENT: Power Management IC (PMIC) or Tristar Charging IC motherboard failure.
      
👉 RECOMMENDATION BY MOHD SHARIQ:
1. If there is no response from the charger and ammeter checks show 0.00A current draw, the issue lies in board-level electronics.
2. Generic shops cannot fix this because it requires micro-soldering. Shariq bhai specializes in micro-soldering logic board IC repairs under microscopic magnification.
3. We desolder and replace dead resistors, FPC terminals, and power chips with absolute precision.

🕒 Estimated restoration time: 1-3 hours.
🛠️ Sourcing: IC chip-level solder mapping.`
    }
  ];

  // Simple keyword matching for custom text
  const getDiagnosticResponse = (text: string): string => {
    const cleanText = text.toLowerCase();
    
    if (cleanText.includes('screen') || cleanText.includes('glass') || cleanText.includes('crack') || cleanText.includes('display') || cleanText.includes('oled') || cleanText.includes('lcd')) {
      return `🔴 ISOLATION ASSESSMENT: Display assembly damage or TrueTone touch controller desync.
      
👉 ADVISORY: Outer glass fractures can spread moisture into the OLED layer. At Rayhan Software Downloading, we perform complete laser-aligned screen assembly replacements and program TrueTone serial numbers so your brightness sensor functions perfectly.
🕒 Duration: 20 mins.
💬 Text Mohd Shariq on WhatsApp for an express appointment!`;
    }
    
    if (cleanText.includes('battery') || cleanText.includes('drain') || cleanText.includes('charge') || cleanText.includes('heat') || cleanText.includes('percent')) {
      return `🔴 ISOLATION ASSESSMENT: Battery life cycles exhausted or charge charging IC failure.
      
👉 ADVISORY: We install zero-cycle high-capacity cells that restore 100% capacity and sync seamlessly with iOS Battery Health reporting. 
🕒 Duration: 15 mins.
📞 Call Shariq bhai at 08096809456 to secure an express slot.`;
    }

    if (cleanText.includes('water') || cleanText.includes('wet') || cleanText.includes('liquid') || cleanText.includes('drop') || cleanText.includes('wash')) {
      return `🚨 EMERGENCY ADVISORY: Active micro-soldering short risk from liquid.
      
👉 IMMEDIATE DIRECT ACTIONS REQUIRED:
1. DO NOT charge or turn the device on.
2. DO NOT use rice.
3. Visit us at Shop No. 2, Royal Plaza immediately. Shariq bhai will execute a deep ultrasonic board-bath to halt corrosion.
💬 Reach out on WhatsApp immediately so we can prep our station!`;
    }

    if (cleanText.includes('boot') || cleanText.includes('loop') || cleanText.includes('stuck') || cleanText.includes('apple') || cleanText.includes('logo') || cleanText.includes('freeze') || cleanText.includes('software') || cleanText.includes('error')) {
      return `🔴 ISOLATION ASSESSMENT: iOS/Android Kernel or firmware filesystem crash.
      
👉 ADVISORY: Trapped log loops can be salvaged. We use specialized flashing docks to safely upgrade your software, recover bricked partition tables, and download secure firmware without wiping your local data.
🕒 Duration: 30 mins.
💬 Book a software recovery with Mohd Shariq.`;
    }

    if (cleanText.includes('motherboard') || cleanText.includes('board') || cleanText.includes('solder') || cleanText.includes('ic') || cleanText.includes('micro') || cleanText.includes('dead')) {
      return `🔴 ISOLATION ASSESSMENT: Motherboard FPC or IC power line short circuit.
      
👉 ADVISORY: Shariq bhai executes micro-soldering board repairs under 40x microscopic magnification. We are highly trained to rebuild copper paths, bridge components, and replace Tristar charging IC chips.
🕒 Duration: 1-3 hours.
📞 Speak directly with Mohd Shariq for high-end board-level care.`;
    }

    // Default response
    return `Greetings. Your query has been logged. 
    
👉 For complex smartphone, iPhone, or iPad issues, nothing beats a direct chat with our lead technician Mohd Shariq. He will provide a detailed diagnostic map and an upfront price quote.
📞 Call directly: 08096809456
💬 WhatsApp: wa.me/${BUSINESS_INFO.whatsappNumber}`;
  };

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // User message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsThinking(true);

    // Simulate tech processing delay
    setTimeout(() => {
      const diagResponse = getDiagnosticResponse(text);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: diagResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsThinking(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleWhatsAppAction = (text: string) => {
    const encodedText = encodeURIComponent(`Hello Mohd Shariq, I have a repair query from your website: "${text.substring(0, 100)}..."`);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Floating Chat Box Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-[#0D0D0D] text-white rounded-3xl shadow-2xl shadow-black/80 w-[92vw] sm:w-[420px] h-[600px] mb-5 flex flex-col overflow-hidden border border-[#878681]/35 relative"
          >
            {/* Ambient subtle glow inside card */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#878681]/5 rounded-full blur-2xl pointer-events-none" />

            {/* Header */}
            <div className="bg-[#121212] p-5 border-b border-[#878681]/20 flex justify-between items-center relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl border border-white/20 bg-black flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#C0C0C0]" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-sm font-bold tracking-wide text-white block">
                    Diagnostics Terminal
                  </span>
                  <span className="text-[9px] font-mono text-[#878681] tracking-widest uppercase block -mt-0.5">
                    MOHD SHARIQ LAB ASSISTANT
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-2 text-[#878681] hover:text-white transition-colors hover:bg-white/5 rounded-lg border border-transparent"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages Log Area */}
            <div 
              className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0A0A0A] brushed-lines relative"
              ref={scrollRef}
            >
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[88%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    {/* Role Avatar icon */}
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border text-[10px] font-mono ${
                      msg.role === 'user' 
                        ? 'bg-white text-black border-white' 
                        : 'bg-[#121212] text-[#C0C0C0] border-[#878681]/30'
                    }`}>
                      {msg.role === 'user' ? 'U' : 'M'}
                    </div>

                    <div className="space-y-1.5">
                      <div 
                        className={`p-4 rounded-2xl text-xs leading-relaxed text-left border ${
                          msg.role === 'user' 
                            ? 'bg-[#1a1a19] text-white border-white/10 rounded-tr-none' 
                            : 'bg-[#121212]/90 text-[#878681] border-[#878681]/20 rounded-tl-none whitespace-pre-line'
                        }`}
                      >
                        {/* If assistant response, color assessment lines and highlight recommendation */}
                        {msg.text}

                        {/* Interactive WhatsApp Helper button inside response if generated */}
                        {msg.role === 'assistant' && msg.id !== 'init' && (
                          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-2">
                            <button
                              onClick={() => handleWhatsAppAction(msg.text)}
                              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black font-bold uppercase tracking-widest text-[9px] font-mono rounded text-center flex items-center justify-center gap-1.5 shadow-md transition-colors"
                            >
                              <MessageSquare className="w-3.5 h-3.5 fill-current" />
                              <span>Enquire On WhatsApp</span>
                            </button>
                            <a 
                              href={`tel:${BUSINESS_INFO.phone}`}
                              className="w-full py-2 bg-[#1a1a19] hover:bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-[9px] font-mono rounded text-center block transition-colors"
                            >
                              Call Shop (08096809456)
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Msg timestamp */}
                      <span className="text-[8px] font-mono text-[#5A5A5A] block text-left">
                        {msg.timestamp}
                      </span>
                    </div>

                  </div>
                </div>
              ))}

              {isThinking && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center bg-[#121212] border border-[#878681]/20 p-3 rounded-xl">
                    <span className="text-[9px] font-mono text-[#878681] tracking-widest uppercase">Diagnosing symptom</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Preset Symptom suggestions when starting */}
              {messages.length === 1 && (
                <div className="space-y-2 pt-4">
                  <span className="text-[9px] font-mono tracking-widest text-[#878681] uppercase block text-left font-bold">
                    SELECT CORE HARDWARE OR FIRMWARE SYMPTOM:
                  </span>
                  <div className="flex flex-col gap-2 text-left">
                    {SYMPTOMS.map((sym, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(sym.query)}
                        className="p-3 bg-[#121212] hover:bg-[#1a1a19] border border-[#878681]/20 hover:border-white/40 rounded-xl text-left text-[11px] text-[#C0C0C0] hover:text-white transition-all duration-200"
                      >
                        {sym.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Textbox */}
            <div className="p-4 bg-[#121212] border-t border-[#878681]/20 relative z-10">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Describe phone symptom (e.g., cracked screen)..." 
                  className="flex-1 bg-black border border-[#878681]/30 focus:border-white/50 rounded-lg px-4 py-3 text-xs outline-none transition-colors placeholder-[#878681] text-white"
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isThinking}
                  className="bg-white text-black p-3 hover:bg-[#C0C0C0] transition-colors rounded-lg disabled:opacity-30"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Round Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="titanium-shine bg-[#121212] hover:bg-[#1a1a19] border border-[#878681]/40 text-white w-14 h-14 flex items-center justify-center rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 z-50 relative group"
        aria-label="Toggle diagnostics assistance"
      >
        <div className="absolute inset-0 rounded-full bg-[#878681]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Cpu className="w-6 h-6 text-white animate-pulse" />
        )}
      </button>
    </div>
  );
};

export default Assistant;
