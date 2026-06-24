/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_IMAGES } from '../constants';
import { Maximize2, Camera, Eye, Info, Tool, Hammer } from 'lucide-react';

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const categories = ['All', 'Technician Workspace', 'Device Diagnostics', 'Repair Tools & Parts', 'iPhone Repair'];

  const filteredImages = GALLERY_IMAGES.filter(img => {
    if (activeCategory === 'All') return true;
    return img.category === activeCategory;
  });

  return (
    <section 
      id="gallery" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            LABORATORY GALLERY
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Behind the Scenes at <br />
            <span className="text-metallic font-semibold">Our Hyderabad Facility</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 text-xs font-mono font-bold uppercase tracking-widest text-[#878681]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-lg border transition-all ${
                activeCategory === cat 
                  ? 'bg-gradient-to-r from-[#2A2A29] to-[#121212] border-[#878681]/50 text-white shadow-lg shadow-black/60' 
                  : 'bg-transparent border-[#878681]/20 hover:text-white hover:border-[#878681]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Masonry-style Flex Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={img.id}
                onClick={() => setSelectedImage(img)}
                className="break-inside-avoid relative rounded-2xl overflow-hidden cursor-pointer chrome-border group shadow-lg shadow-black/40"
              >
                {/* Photo Element */}
                <div className="overflow-hidden relative bg-[#121212] flex items-center justify-center">
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transform scale-90 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Micro Info Frame */}
                <div className="p-4 bg-[#121212]/95 border-t border-[#878681]/15 text-left">
                  <span className="text-[8px] font-mono tracking-widest text-[#878681] uppercase block mb-1">
                    {img.category}
                  </span>
                  <h3 className="text-xs font-serif font-bold text-[#F5F5F5] group-hover:text-white transition-colors">
                    {img.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Lightbox Slider */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col justify-center items-center p-4 sm:p-8"
              onClick={() => setSelectedImage(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-black/60 hover:bg-black text-white hover:text-[#C0C0C0] transition-colors border border-white/15 text-xs z-50 font-mono"
              >
                ✕ CLOSE
              </button>

              <div 
                className="max-w-5xl w-full flex flex-col items-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image display */}
                <motion.div 
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  className="rounded-2xl overflow-hidden border border-[#878681]/30 max-h-[75vh] flex items-center justify-center bg-black relative"
                >
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-[75vh] object-contain"
                  />
                </motion.div>

                {/* Image Details Caption Bar */}
                <div className="w-full max-w-2xl mt-6 p-6 rounded-2xl bg-[#0D0D0D] border border-[#878681]/25 text-left space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-white/10 text-[#C0C0C0] text-[8px] font-mono tracking-widest font-bold uppercase">
                      {selectedImage.category}
                    </span>
                    <span className="text-[10px] font-mono text-[#878681] uppercase tracking-wider">
                      HYDERABAD LABORATORY PHOTO
                    </span>
                  </div>
                  <h3 className="text-xl font-serif text-white font-semibold">
                    {selectedImage.title}
                  </h3>
                  <p className="text-xs text-[#878681] leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Gallery;
