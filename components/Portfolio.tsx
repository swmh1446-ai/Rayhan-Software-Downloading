/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_ITEMS } from '../constants';
import { Layers, Shield, Eye, Settings, Heart, AlertCircle, Sparkles } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = [
    'All',
    'iPhone Screen Repair',
    'Battery Replacement',
    'Software Repair',
    'Data Recovery',
    'Hardware Repair',
    'Device Optimization'
  ];

  const filteredItems = PORTFOLIO_ITEMS.filter(item => {
    if (activeTab === 'All') return true;
    return item.category === activeTab;
  });

  return (
    <section 
      id="portfolio" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            TECHNICAL REPAIR PORTFOLIO
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Case Studies in <br />
            <span className="text-metallic font-semibold">Micro-Electronics Restoration</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded text-xs font-mono font-semibold tracking-wider uppercase transition-all border ${
                activeTab === cat 
                  ? 'bg-white text-black border-white shadow-xl shadow-white/5' 
                  : 'bg-transparent text-[#878681] border-[#878681]/25 hover:text-white hover:border-[#878681]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onMouseEnter={() => setHoveredIndex(item.id)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="chrome-border rounded-2xl overflow-hidden flex flex-col justify-between group h-full hover:border-[#878681]/40 transition-colors"
              >
                {/* Image Showcase */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#121212]">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 px-2.5 py-1 rounded bg-black/80 border border-[#878681]/30 text-[9px] font-mono tracking-wider font-bold uppercase text-[#C0C0C0]">
                    {item.category}
                  </span>

                  {/* Complexity Pill */}
                  <span className={`absolute top-4 right-4 px-2.5 py-1 rounded text-[9px] font-mono font-bold uppercase ${
                    item.complexity === 'Expert' 
                      ? 'bg-rose-950/80 text-rose-300 border border-rose-800/40' 
                      : item.complexity === 'Advanced' 
                      ? 'bg-amber-950/80 text-amber-300 border border-amber-800/40' 
                      : 'bg-[#1a1a19]/80 text-[#878681] border border-[#878681]/20'
                  }`}>
                    {item.complexity} Grade
                  </span>
                </div>

                {/* Info block */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-lg font-serif font-semibold text-[#F5F5F5] group-hover:text-white transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#878681] leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  {/* Stats & Before Overlay Trigger */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#878681]/15">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#878681]">Calibration metric:</span>
                      <span className="text-xs font-mono font-bold text-white uppercase tracking-wider mt-0.5">{item.successStat}</span>
                    </div>

                    <button
                      onClick={() => setSelectedProject(item)}
                      className="p-2.5 rounded-lg bg-[#121212] hover:bg-[#1a1a19] border border-[#878681]/25 text-[#C0C0C0] hover:text-white transition-colors flex items-center justify-center"
                      title="Inspect repair project"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal Lightbox for Project Inspector */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-[#0D0D0D] border border-[#878681]/30 max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white hover:text-[#C0C0C0] transition-colors border border-white/10"
                >
                  ✕
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Photo Section (Before and After if exists) */}
                  <div className="bg-black relative flex flex-col justify-center aspect-square md:aspect-auto">
                    <img 
                      src={selectedProject.imageUrl} 
                      alt={selectedProject.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    
                    {selectedProject.beforeImageUrl && (
                      <div className="absolute bottom-4 left-4 right-4 p-3 bg-black/80 border border-[#878681]/30 rounded-lg flex justify-between items-center text-[10px] font-mono">
                        <span className="text-[#878681] uppercase">BEFORE RESTORATION:</span>
                        <a 
                          href={selectedProject.beforeImageUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-white hover:underline uppercase font-bold"
                        >
                          View Original Damaged Device
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Detail text Section */}
                  <div className="p-8 flex flex-col justify-between text-left space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#121212] border border-[#878681]/35 text-[9px] font-mono tracking-widest text-[#C0C0C0] uppercase">
                          {selectedProject.category}
                        </span>
                        <span className="text-[10px] font-mono text-[#878681] uppercase tracking-wider">
                          {selectedProject.complexity} CALIBRATION
                        </span>
                      </div>

                      <h3 className="text-2xl font-serif text-white leading-tight font-medium">
                        {selectedProject.title}
                      </h3>

                      <p className="text-xs text-[#878681] leading-relaxed">
                        {selectedProject.description}
                      </p>

                      {/* Technical specifications */}
                      <div className="p-4 rounded-lg bg-[#121212] border border-[#878681]/20 space-y-2.5">
                        <span className="text-[9px] font-mono text-[#878681] uppercase tracking-widest block">RESTORE SPECIFICATIONS:</span>
                        
                        <div className="grid grid-cols-2 gap-3 text-[10px] font-mono text-white">
                          <div className="flex flex-col border-r border-[#878681]/15 pr-2">
                            <span className="text-[#878681] uppercase text-[8px]">Craftsman</span>
                            <span className="font-semibold">Mohd Shariq</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[#878681] uppercase text-[8px]">Device Status</span>
                            <span className="text-emerald-400 font-semibold uppercase">Fully Reprogrammed</span>
                          </div>
                          <div className="flex flex-col border-r border-[#878681]/15 pr-2">
                            <span className="text-[#878681] uppercase text-[8px]">Water sealing</span>
                            <span className="font-semibold">True Gasket Re-applied</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[#878681] uppercase text-[8px]">Outcome</span>
                            <span className="text-white font-semibold uppercase">{selectedProject.successStat}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Modal CTA */}
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        const contactEl = document.getElementById('contact');
                        if (contactEl) {
                          contactEl.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="w-full py-3.5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[#C0C0C0] transition-colors rounded text-center block"
                    >
                      Enquire For Similar Repair
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Portfolio;
