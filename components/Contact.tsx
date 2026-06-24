/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, BUSINESS_HOURS } from '../constants';
import { Phone, MapPin, Clock, MessageSquare, ExternalLink, Star, Compass } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section 
      id="contact" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#878681]/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            LOCATION & BOOKING DESK
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Visit the Laboratory in <br />
            <span className="text-metallic font-semibold">Lakdikapul, Hyderabad</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Contact Block Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Column 1: Info & Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            
            {/* Business Card Details */}
            <div className="space-y-6">
              <span className="text-xs font-mono tracking-widest text-[#878681] uppercase block font-bold border-b border-[#878681]/15 pb-2">
                VERIFIED BUSINESS CONCIERGE
              </span>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-white font-medium">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-xs text-[#878681] leading-relaxed max-w-sm">
                  Located opposite Srikara Hospital, right beside Royal Armoury, Shop No. 2, Royal Plaza. Premium service center with standard parking facilities.
                </p>
              </div>

              {/* Direct Access coordinates */}
              <div className="space-y-4 text-xs font-mono">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#878681] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[#878681] uppercase text-[9px] block">ADDRESS:</span>
                    <span className="text-white block leading-relaxed">{BUSINESS_INFO.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#878681] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[#878681] uppercase text-[9px] block">DIRECT LINE:</span>
                    <a href={`tel:${BUSINESS_INFO.phone}`} className="text-white hover:underline text-sm font-bold block">
                      {BUSINESS_INFO.phoneFormatted}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[#878681] uppercase text-[9px] block">REPUTATION SCORE:</span>
                    <span className="text-white block font-sans font-bold">5.0 / 5.0 Google Rating Verified</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="py-3 px-4 bg-white text-black font-bold uppercase tracking-widest text-[10px] text-center rounded transition-all duration-300 hover:bg-[#C0C0C0] flex items-center justify-center gap-1.5 font-mono"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              
              <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-emerald-500 text-black font-bold uppercase tracking-widest text-[10px] text-center rounded transition-all duration-300 hover:bg-emerald-600 flex items-center justify-center gap-1.5 font-mono"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>WhatsApp</span>
              </a>

              <a 
                href={BUSINESS_INFO.mapCoordinatesLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 bg-[#121212] border border-[#878681]/30 text-white font-bold uppercase tracking-widest text-[10px] text-center rounded transition-all duration-300 hover:bg-white/5 flex items-center justify-center gap-1.5 font-mono"
              >
                <Compass className="w-3.5 h-3.5 text-[#878681]" />
                <span>Directions</span>
              </a>
            </div>

          </div>

          {/* Column 2: Maps Mockup Card */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#121212]/90 border border-[#878681]/25 p-6 rounded-2xl shadow-xl text-left">
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-[#878681]/15 pb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase font-bold">SCHEMATIC LOCATION CARD</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-glow" />
              </div>

              {/* Styled mock map area */}
              <div className="w-full aspect-[4/3] rounded-xl bg-[#0A0A0A] border border-[#878681]/15 relative overflow-hidden flex items-center justify-center p-4">
                {/* stylized dark grids and dots representing roads */}
                <div className="absolute inset-0 bg-gradient-to-tr from-[#121212] via-[#050505] to-[#121212]" />
                
                {/* Simulated routes overlay */}
                <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M-10,40 H400 M-10,120 H400 M-10,200 H400" stroke="#878681" strokeWidth="1" strokeDasharray="3,3" />
                  <path d="M50,-10 V300 M150,-10 V300 M250,-10 V300" stroke="#878681" strokeWidth="1" strokeDasharray="3,3" />
                  {/* Srikara Hospital to shop vector */}
                  <path d="M150,120 L250,200" stroke="#fff" strokeWidth="2.5" />
                </svg>

                {/* Central pin marker */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-9 h-9 rounded-full bg-[#F5F5F5] border-2 border-[#878681] flex items-center justify-center shadow-lg transform -translate-y-1">
                    <MapPin className="w-5 h-5 text-black" />
                  </div>
                  <div className="px-3 py-1.5 bg-black border border-[#878681]/40 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider text-white mt-2 shadow-2xl">
                    Rayhan Software
                  </div>
                </div>

                {/* Srikara Hospital Label */}
                <div className="absolute top-10 left-6 px-2 py-1 bg-black/80 border border-[#878681]/15 rounded text-[8px] font-mono uppercase tracking-wider text-[#878681]">
                  Opp Srikara Hospital
                </div>

                {/* Royal Armoury Label */}
                <div className="absolute bottom-10 right-6 px-2 py-1 bg-black/80 border border-[#878681]/15 rounded text-[8px] font-mono uppercase tracking-wider text-[#878681]">
                  Beside Royal Armoury
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[9px] font-mono text-[#878681] uppercase tracking-widest block">NAVIGATIONAL ADVISORY:</span>
                <p className="text-[10px] text-[#878681] leading-relaxed">
                  When traveling along Lakdikapool Road, keep Srikara Hospital on your right. The Royal Plaza complex is situated opposite. Look for Shop No. 2 directly beside the Royal Armoury storefront.
                </p>
              </div>
            </div>

            <a 
              href={BUSINESS_INFO.mapCoordinatesLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#1a1a19] hover:bg-[#252524] border border-[#878681]/30 rounded text-[9px] font-mono font-bold uppercase tracking-widest text-white text-center flex items-center justify-center gap-1.5 mt-4"
            >
              <span>Launch Google Maps Route</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Column 3: Business Hours */}
          <div className="lg:col-span-3 bg-[#121212]/90 border border-[#878681]/25 p-6 rounded-2xl shadow-xl flex flex-col justify-between text-left">
            <div className="space-y-6">
              <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase font-bold block border-b border-[#878681]/15 pb-2">
                CHRONO BUSINESS HOURS
              </span>
              
              <div className="space-y-3">
                {BUSINESS_HOURS.map((bh) => (
                  <div 
                    key={bh.day}
                    className="flex justify-between items-center text-xs border-b border-[#878681]/10 pb-2.5"
                  >
                    <span className="font-serif text-[#C0C0C0] font-medium">{bh.day}</span>
                    <div className="flex flex-col items-end">
                      <span className="font-mono text-white text-[11px] font-semibold">{bh.hours}</span>
                      <span className="text-[8px] text-emerald-400 font-mono uppercase tracking-wider mt-0.5">{bh.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-gradient-to-tr from-[#1a1a19] to-black border border-[#878681]/20 mt-4">
              <div className="flex items-center gap-2 mb-1.5">
                <Clock className="w-4 h-4 text-[#878681]" />
                <span className="text-[9px] font-mono font-bold tracking-widest text-white uppercase">WEEKEND SERVICE AVAILABILITY</span>
              </div>
              <p className="text-[10px] text-[#878681] leading-relaxed">
                We remain fully active on Sundays from 11:00 AM to 08:00 PM to assist you with urgent software and screen setups.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
