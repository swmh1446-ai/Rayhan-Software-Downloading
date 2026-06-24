/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO } from '../constants';
import { Phone, MapPin, Shield, Star, Clock, Smartphone } from 'lucide-react';

interface HeroProps {
  onNavClick: (targetId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavClick }) => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-[#0A0A0A] overflow-hidden brushed-lines"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#878681]/10 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-8">
            
            {/* Tagline/Rating Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-start items-center gap-2.5 bg-[#121212] border border-[#878681]/35 px-4 py-2 rounded-full text-xs font-semibold tracking-wider text-white font-mono"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 pulse-glow" />
              <span>HYDERABAD'S PREMIER iPHONE & SMARTPHONE LABORATORY</span>
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light tracking-tight text-[#F5F5F5] leading-none"
              >
                Professional <br />
                <span className="text-metallic font-semibold">iPhone & Mobile</span> <br />
                Repair Services
              </motion.h1>
              
              {/* Subheadline */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-base sm:text-lg text-[#878681] max-w-xl font-normal leading-relaxed"
              >
                Trusted, rapid restoration for Apple iPhone and premium smartphone users in Hyderabad. Expert board-level diagnostics, certified components, and fast turnaround.
              </motion.p>
            </div>

            {/* Key Value Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-3 gap-4 border-y border-[#878681]/15 py-6 max-w-xl text-[#F5F5F5]"
            >
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-tight text-[#C0C0C0]">5.0 ★</span>
                <span className="text-[10px] uppercase tracking-widest text-[#878681] font-mono font-bold mt-1">Google Rating</span>
              </div>
              <div className="flex flex-col border-x border-[#878681]/15 px-4">
                <span className="text-xl font-serif font-bold tracking-tight text-[#C0C0C0]">20 Mins</span>
                <span className="text-[10px] uppercase tracking-widest text-[#878681] font-mono font-bold mt-1">Avg. Screen Fix</span>
              </div>
              <div className="flex flex-col px-4">
                <span className="text-xl font-serif font-bold tracking-tight text-[#C0C0C0]">Mohd Shariq</span>
                <span className="text-[10px] uppercase tracking-widest text-[#878681] font-mono font-bold mt-1">Master Tech</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 max-w-md sm:max-w-xl"
            >
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="titanium-shine flex-1 text-center bg-[#F5F5F5] hover:bg-[#C0C0C0] text-[#0A0A0A] py-4 px-6 rounded text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl hover:shadow-white/5 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call 08096809456</span>
              </a>
              <a 
                href={BUSINESS_INFO.mapCoordinatesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-transparent hover:bg-white/5 text-[#F5F5F5] border border-[#878681]/40 py-4 px-6 rounded text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-[#878681]" />
                <span>Get Directions</span>
              </a>
            </motion.div>

            {/* Locator Subtext */}
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[10px] text-[#878681] tracking-wider uppercase font-mono"
            >
              Opposite Srikara Hospital • Beside Royal Armoury, Lakdikapul, Hyderabad
            </motion.span>
          </div>

          {/* Right Product Mockup Display */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Custom Interactive Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative w-full max-w-[340px] aspect-[9/18] rounded-[48px] bg-gradient-to-tr from-[#121212] via-[#0D0D0D] to-[#202020] p-3.5 border-[4px] border-[#878681]/40 shadow-[0_0_80px_rgba(135,134,129,0.15)] overflow-hidden"
            >
              {/* iPhone Island / Dynamic Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black z-20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#121212] border border-blue-500/20 mr-2" />
                <div className="w-1 h-1 rounded-full bg-[#0D0D0D] border border-green-500/10" />
              </div>

              {/* In-Screen Mockup Content */}
              <div className="w-full h-full rounded-[38px] bg-[#050505] relative z-10 overflow-hidden flex flex-col justify-between p-6 pt-12 text-white">
                {/* Network / Power indicators */}
                <div className="flex justify-between items-center text-[8px] font-mono text-[#878681] tracking-widest">
                  <span>9:41 AM</span>
                  <div className="flex items-center gap-1">
                    <span>5G LTE</span>
                    <div className="w-4 h-2 border border-[#878681] rounded-sm p-0.5 flex items-center">
                      <div className="w-full h-full bg-emerald-400" />
                    </div>
                  </div>
                </div>

                {/* Simulated Diagnostic Interface */}
                <div className="flex-1 flex flex-col justify-center space-y-4 my-4">
                  <div className="flex items-center justify-center">
                    <Smartphone className="w-16 h-16 text-[#C0C0C0] animate-pulse" />
                  </div>
                  
                  <div className="text-center space-y-1">
                    <span className="text-[10px] font-mono text-[#878681] tracking-wider block uppercase">DEVICE DIAGNOSTICS</span>
                    <span className="text-sm font-serif font-medium text-[#F5F5F5]">iPhone 15 Pro Laboratory</span>
                  </div>

                  {/* Micro Tech indicators */}
                  <div className="space-y-1.5 font-mono text-[9px] text-[#878681]">
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>TrueTone status:</span>
                      <span className="text-emerald-400">READY</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>Battery health:</span>
                      <span className="text-emerald-400">CALIBRATING</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>IC Soldering check:</span>
                      <span className="text-[#C0C0C0]">PASS</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Diagnostics:</span>
                      <span className="text-white">Mohd Shariq</span>
                    </div>
                  </div>
                </div>

                {/* Screen Button Indicator */}
                <button 
                  onClick={() => onNavClick('estimator')}
                  className="w-full py-2.5 bg-gradient-to-r from-[#2c2c2c] to-[#1a1a1a] border border-[#878681]/30 rounded-xl text-[9px] font-mono font-bold tracking-widest uppercase text-[#F5F5F5] hover:border-white/50 active:scale-95 transition-all text-center block"
                >
                  Diagnose My Device
                </button>
              </div>
            </motion.div>

            {/* floating metallic elements */}
            <motion.div 
              animate={{ y: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-6 -left-6 z-20 flex items-center gap-2 bg-[#121212]/90 border border-[#878681]/30 py-2.5 px-4 rounded-xl shadow-2xl backdrop-blur-md"
            >
              <Shield className="w-5 h-5 text-emerald-400" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">100% Secure</span>
                <span className="text-[8px] text-[#878681] font-mono tracking-wide">Data preservation</span>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [6, -6, 6] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 z-20 flex items-center gap-2 bg-[#121212]/90 border border-[#878681]/30 py-2.5 px-4 rounded-xl shadow-2xl backdrop-blur-md"
            >
              <Clock className="w-5 h-5 text-[#C0C0C0]" />
              <div className="flex flex-col text-left">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">Express Work</span>
                <span className="text-[8px] text-[#878681] font-mono tracking-wide">Most repairs in 20m</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
