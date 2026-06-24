/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, WHY_CHOOSE_US_STATS } from '../constants';
import { Shield, Award, Users, Zap, CheckCircle, Heart, Star } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Award className="w-6 h-6 text-[#C0C0C0]" />,
      title: 'Trusted Service',
      desc: 'Highly recommended throughout Hyderabad for absolute honesty, fair flat pricing, and genuine manufacturer-grade parts.'
    },
    {
      icon: <Users className="w-6 h-6 text-[#C0C0C0]" />,
      title: 'Experienced Technician',
      desc: 'Led directly by Mohd Shariq, a master of microelectronics who resolves complex logic-board and iOS failures that baffle other stores.'
    },
    {
      icon: <Heart className="w-6 h-6 text-[#C0C0C0]" />,
      title: 'Customer Satisfaction',
      desc: 'We treat every iPhone and Android device as a personal asset, ensuring pristine physical care and complete visual refinement.'
    },
    {
      icon: <Zap className="w-6 h-6 text-[#C0C0C0]" />,
      title: 'Fast Turnaround',
      desc: 'We value your time. Over 80% of battery, camera, and display assembly replacements are completed in under 20 minutes.'
    },
    {
      icon: <Shield className="w-6 h-6 text-[#C0C0C0]" />,
      title: 'Quality Repairs',
      desc: 'Our repairs utilize aerospace-grade tools and premium calibrated components to restore water-proofing and TrueTone features.'
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative overflow-hidden"
    >
      {/* Background Ambient Mesh */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#5A5A5A]/5 to-transparent blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            ABOUT THE SERVICE CENTER
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Restoring Flagship Hardware to <br />
            <span className="text-metallic font-semibold">Factory Precision</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Content Block Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <span className="text-sm font-mono text-[#878681] tracking-widest uppercase block border-b border-[#878681]/15 pb-2">
              RAYHAN SOFTWARE DOWNLOADING
            </span>
            
            <p className="text-lg text-[#F5F5F5] font-serif font-light leading-relaxed">
              Located in the heart of Lakdikapul, Hyderabad, Rayhan Software Downloading has established a stellar reputation as the city's premier boutique mobile laboratory. 
            </p>

            <p className="text-sm text-[#878681] leading-relaxed">
              Founded by master technician <strong className="text-white">Mohd Shariq</strong>, we operate with a singular philosophy: executing surgical-grade hardware diagnostics and custom software configurations with peerless precision. We reject low-grade generic components in favor of high-calibrated alternatives that protect your smartphone's resale value and lifespan.
            </p>

            {/* Quick Location badge */}
            <div className="p-5 rounded-2xl bg-[#121212] border border-[#878681]/20 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold tracking-widest uppercase text-white font-mono">LAB LOCATION DETAILS</span>
              </div>
              <p className="text-xs text-[#878681] leading-relaxed font-sans">
                Shop No. 2, Royal Plaza, Lakdikapul Road, Beside Royal Armoury, Opposite Srikara Hospital, Hyderabad, Telangana 500004.
              </p>
            </div>
          </div>

          {/* Right Highlights Column */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((h, idx) => (
              <div 
                key={idx}
                className="chrome-border p-6 rounded-2xl transition-all duration-300 group hover:-translate-y-1 hover:border-[#878681]/40"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-[#0F0F0F] to-[#252525] border border-[#878681]/25 mb-5 group-hover:scale-110 transition-transform">
                  {h.icon}
                </div>
                <h3 className="text-lg font-serif font-semibold text-[#F5F5F5] mb-2">
                  {h.title}
                </h3>
                <p className="text-xs text-[#878681] leading-relaxed">
                  {h.desc}
                </p>
              </div>
            ))}

            {/* Statistics Card Bento Box */}
            <div className="bg-gradient-to-tr from-[#121212] to-[#0A0A0A] border border-[#878681]/25 p-6 rounded-2xl flex flex-col justify-between min-h-[160px] group hover:border-[#878681]/40 transition-colors">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <span className="text-[10px] text-white tracking-widest uppercase font-mono ml-2 font-bold">5.0 GOOGLE RATING</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-serif text-white tracking-tight font-bold">140+ Customers</span>
                <span className="text-[10px] text-[#878681] uppercase tracking-widest font-mono block">Highly Verified Feedback</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bento Stats Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-[#878681]/15">
          {WHY_CHOOSE_US_STATS.map((s, idx) => (
            <div key={idx} className="p-4 text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-serif text-white tracking-tight font-bold text-metallic block">
                {s.value}
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#C0C0C0] font-mono block">
                {s.label}
              </span>
              <span className="text-[10px] text-[#878681] block">
                {s.detail}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
