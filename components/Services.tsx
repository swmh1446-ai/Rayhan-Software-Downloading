/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES, BUSINESS_INFO } from '../constants';
import * as Icons from 'lucide-react';
import { Search, Clock, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

interface ServicesProps {
  onSelectServiceForEstimate: (serviceName: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onSelectServiceForEstimate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | 'Hardware' | 'Software' | 'Maintenance'>('All');

  // Map icon strings to Lucide components dynamically
  const getIcon = (iconName: string) => {
    // Dynamic mapping fallback
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-5 h-5 text-white" />;
    }
    return <Icons.Smartphone className="w-5 h-5 text-white" />;
  };

  const filteredServices = SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeCategory === 'All') return matchesSearch;
    if (activeCategory === 'Hardware') {
      return matchesSearch && [
        'iphone-repair', 
        'screen-replacement', 
        'battery-replacement', 
        'hardware-repair', 
        'data-recovery'
      ].includes(service.id);
    }
    if (activeCategory === 'Software') {
      return matchesSearch && [
        'ios-troubleshooting', 
        'software-downloading', 
        'software-installation', 
        'mobile-unlocking'
      ].includes(service.id);
    }
    if (activeCategory === 'Maintenance') {
      return matchesSearch && [
        'mobile-diagnostics', 
        'device-optimization', 
        'smartphone-maintenance'
      ].includes(service.id);
    }
    return matchesSearch;
  });

  return (
    <section 
      id="services" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-[#878681]/5 to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="text-left space-y-4 max-w-2xl">
            <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
              CERTIFIED SERVICE CATALOG
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
              Surgical Interventions for <br />
              <span className="text-metallic font-semibold">Premium Hardware</span>
            </h2>
            <p className="text-xs text-[#878681] max-w-lg leading-relaxed">
              Explore our comprehensive range of specialized service treatments, calibrated for iPhones, high-end tablets, and advanced Android systems.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#878681]" />
            <input 
              type="text" 
              placeholder="Search services (e.g. Screen)..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#121212] border border-[#878681]/25 rounded-lg py-3 pl-11 pr-4 text-xs text-white placeholder-[#878681] focus:outline-none focus:border-white/50 transition-all font-mono"
            />
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#878681]/15 pb-6 mb-12 text-xs font-mono font-bold tracking-wider uppercase text-[#878681]">
          {['All', 'Hardware', 'Software', 'Maintenance'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as any)}
              className={`px-5 py-2.5 rounded-md transition-all ${
                activeCategory === cat 
                  ? 'bg-gradient-to-r from-[#2A2A29] to-[#1F1F1E] border border-[#878681]/40 text-white shadow-lg shadow-black/40' 
                  : 'hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={service.id}
              className="titanium-shine chrome-border rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Card Header */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#121212] to-[#2E2E2D] border border-[#878681]/30 flex items-center justify-center shadow-md">
                    {getIcon(service.iconName)}
                  </div>
                  
                  {service.badge && (
                    <span className="px-2.5 py-1 rounded bg-[#F5F5F5]/10 border border-[#C0C0C0]/20 text-[9px] font-mono tracking-widest text-[#F5F5F5] uppercase">
                      {service.badge}
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-left">
                  <h3 className="text-lg font-serif font-semibold text-[#F5F5F5] group-hover:text-white transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-xs text-[#878681] leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Features & CTA */}
              <div className="mt-8 pt-6 border-t border-[#878681]/15 space-y-6 text-left">
                {/* Micro Features list */}
                <div className="space-y-2">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-[10px] text-[#C0C0C0] font-mono font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-[#878681] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Avg Time & Button row */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-wide text-[#878681]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Avg: {service.averageTime}</span>
                  </div>

                  <button
                    onClick={() => onSelectServiceForEstimate(service.name)}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#F5F5F5] group-hover:text-[#C0C0C0] transition-colors"
                  >
                    <span>Instant Quote</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Alert */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-tr from-[#121212] to-[#0A0A0A] border border-[#878681]/25 flex flex-col md:flex-row items-center justify-between text-left gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C0C0C0]" />
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-white">BOARD LEVEL REPAIR SPECIALIST</span>
            </div>
            <p className="text-xs text-[#878681] max-w-2xl leading-relaxed">
              We specialize in deep micro-soldering and integrated circuit (IC) repair. If other shops told you your motherboard is dead, bring it to Mohd Shariq for an advanced micro-soldering assessment.
            </p>
          </div>

          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="w-full md:w-auto px-6 py-3 bg-[#F5F5F5] hover:bg-[#C0C0C0] text-black rounded text-[10px] font-bold uppercase tracking-widest transition-colors font-mono block text-center whitespace-nowrap shrink-0"
          >
            Ask Mohd Shariq Directly
          </a>
        </div>

      </div>
    </section>
  );
};

export default Services;
