/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';
import { Phone, MapPin, Star, MessageSquare, ChevronRight, Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onLinkClick: (targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <footer className="bg-[#050505] pt-20 pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#878681]/20 text-[#878681]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-[#878681]/15 pb-16 text-left">
        
        {/* Brand details */}
        <div className="md:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded border border-white/20 flex items-center justify-center bg-gradient-to-tr from-black to-[#2A2A29]">
              <span className="text-white font-serif font-bold text-lg select-none">R</span>
            </div>
            <div>
              <span className="text-sm font-semibold tracking-[0.25em] text-[#F5F5F5] uppercase block font-sans">
                RAYHAN
              </span>
              <span className="text-[10px] text-[#878681] tracking-widest uppercase block -mt-1 font-mono font-medium">
                iPhone Service
              </span>
            </div>
          </div>
          
          <p className="text-xs leading-relaxed max-w-sm">
            Rayhan Software Downloading is Hyderabad's trusted premium iOS diagnostics and smartphone micro-soldering laboratory. Managed directly by master technician Mohd Shariq.
          </p>

          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-white tracking-widest bg-[#121212] border border-[#878681]/25 py-1.5 px-3 rounded-full w-fit">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span>5.0 GOOGLE RATING (140+ REVIEWS)</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="font-mono text-xs font-bold uppercase text-white tracking-widest border-b border-[#878681]/15 pb-2">
            Quick Navigation
          </h4>
          <ul className="space-y-3 text-xs font-medium uppercase tracking-wider font-sans">
            <li>
              <button onClick={() => onLinkClick('services')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>Services</span>
              </button>
            </li>
            <li>
              <button onClick={() => onLinkClick('about')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>About</span>
              </button>
            </li>
            <li>
              <button onClick={() => onLinkClick('portfolio')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>Portfolio</span>
              </button>
            </li>
            <li>
              <button onClick={() => onLinkClick('estimator')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>Diagnostics</span>
              </button>
            </li>
            <li>
              <button onClick={() => onLinkClick('gallery')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>Gallery</span>
              </button>
            </li>
            <li>
              <button onClick={() => onLinkClick('contact')} className="hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight className="w-3 h-3 text-[#878681]/60" />
                <span>Contact</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Services List */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="font-mono text-xs font-bold uppercase text-white tracking-widest border-b border-[#878681]/15 pb-2">
            Specialized Care
          </h4>
          <ul className="space-y-3.5 text-xs text-[#878681]">
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>iPhone Screen Calibration</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C0C0C0] shrink-0" />
              <span>Dual-Cell Battery Swaps</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C0C0C0] shrink-0" />
              <span>Board-Level micro-soldering</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C0C0C0] shrink-0" />
              <span>Deep iOS Bootloop Rescue</span>
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C0C0C0] shrink-0" />
              <span>Official Global Unlocks</span>
            </li>
          </ul>
        </div>

        {/* Subscribe / Alert Column */}
        <div className="md:col-span-3 space-y-6">
          <h4 className="font-mono text-xs font-bold uppercase text-white tracking-widest border-b border-[#878681]/15 pb-2">
            Quick Inquiries
          </h4>
          <form onSubmit={handleSubscribe} className="space-y-4">
            <p className="text-[11px] leading-relaxed text-[#878681]">
              Submit your email to receive direct notifications of operating hours, special discount weeks, or maintenance schedules in Lakdikapul.
            </p>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribeStatus === 'success' || subscribeStatus === 'loading'}
                className="w-full bg-[#121212] border border-[#878681]/30 rounded px-4 py-3 text-xs text-white placeholder-[#878681] focus:outline-none focus:border-white/50 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={subscribeStatus === 'success' || subscribeStatus === 'loading'}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-widest text-[#F5F5F5] hover:text-[#C0C0C0] transition-colors disabled:opacity-50"
              >
                {subscribeStatus === 'idle' && 'JOIN'}
                {subscribeStatus === 'loading' && '...'}
                {subscribeStatus === 'success' && 'DONE'}
              </button>
            </div>
            {subscribeStatus === 'success' && (
              <p className="text-[10px] text-emerald-400 font-mono">✓ Successfully joined laboratory registry.</p>
            )}
          </form>
        </div>

      </div>

      {/* Under Footer Credits */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono tracking-widest uppercase gap-4">
        <p className="text-center sm:text-left">
          © {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved. 
        </p>
        
        <p className="text-center sm:text-right text-[#555554]">
          Shop No. 2, Royal Plaza, Hyderabad • Managed by Mohd Shariq
        </p>
      </div>
    </footer>
  );
};

export default Footer;
