/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US_ITEMS, BUSINESS_INFO } from '../constants';
import { ShieldCheck, Truck, Percent, Award, Settings, MessageSquare, MapPin, Smile } from 'lucide-react';

const Features: React.FC = () => {
  const chooseUsItems = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Trusted Local Business',
      desc: 'Rayhan Software Downloading is a highly recognized mobile repair authority in Hyderabad, with deep roots in customer integrity.'
    },
    {
      icon: <Award className="w-5 h-5 text-white" />,
      title: 'Experienced Technician',
      desc: 'Mohd Shariq is a master technician specializing in intricate logic boards, microscopic FPC solder paths, and deep iOS debugging.'
    },
    {
      icon: <Truck className="w-5 h-5 text-white" />,
      title: 'Fast Turnaround',
      desc: '90% of screen assembly restorations and battery swaps are completed within 20 minutes on our express testing tables.'
    },
    {
      icon: <Percent className="w-5 h-5 text-white" />,
      title: 'Affordable Pricing',
      desc: 'Transparent upfront flat rates. No diagnostics fees for standard checks, and we maintain full transparency of part sourcing.'
    },
    {
      icon: <Settings className="w-5 h-5 text-white" />,
      title: 'Quality Repairs',
      desc: 'We stock premium grade-A assemblies, titanium structural frames, and zero-cycle high-capacity cells that replicate original-spec behavior.'
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-white" />,
      title: 'Excellent Customer Support',
      desc: 'Direct consultation with Shariq bhai. Receive step-by-step photos of complex board reconstructions on WhatsApp.'
    },
    {
      icon: <MapPin className="w-5 h-5 text-white" />,
      title: 'Convenient Location',
      desc: 'Perfectly situated on Lakdikapool Road, Shop No. 2, Royal Plaza. Easy access with parking beside Royal Armoury.'
    },
    {
      icon: <Smile className="w-5 h-5 text-emerald-400" />,
      title: 'Customer Satisfaction',
      desc: 'Our 5-star Google rating stands as a perfect testament to our focus on detail, cleanliness, and long-term repair reliability.'
    }
  ];

  return (
    <section 
      id="features" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      {/* Visual Ambient Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#878681]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            OUR GUIDING PRINCIPLES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Engineered for Integrity, <br />
            <span className="text-metallic font-semibold">Calibrated for Performance</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {chooseUsItems.map((item, idx) => (
            <div
              key={idx}
              className="chrome-border p-6 rounded-2xl flex flex-col justify-between text-left space-y-6 group hover:-translate-y-1 hover:border-[#878681]/40 transition-all duration-300 shadow-md shadow-black/20"
            >
              <div className="space-y-4">
                {/* Micro Icon frame */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#121212] to-[#2E2E2D] border border-[#878681]/25 flex items-center justify-center group-hover:scale-105 transition-transform shadow-md">
                  {item.icon}
                </div>

                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs text-[#878681] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Direct Callback Alert */}
        <div className="mt-16 text-center">
          <span className="text-[10px] font-mono tracking-widest text-[#878681] uppercase block mb-4">
            HAVE A CRITICAL ISSUE? CONSULT DIRECTLY WITH MOHD SHARIQ
          </span>
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#121212] border border-[#878681]/25 px-6 py-4 rounded-2xl">
            <span className="text-xs text-white font-serif font-medium">
              "My priority is returning your smartphone to pristine order."
            </span>
            <div className="w-[1px] h-4 bg-[#878681]/20 hidden sm:block" />
            <a 
              href={`tel:${BUSINESS_INFO.phone}`} 
              className="text-xs font-mono font-bold text-white hover:text-[#C0C0C0] underline tracking-widest uppercase"
            >
              Call 08096809456
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
