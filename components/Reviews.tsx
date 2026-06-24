/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { REVIEWS, BUSINESS_INFO } from '../constants';
import { Star, MessageSquare, Quote, CheckCircle } from 'lucide-react';

const Reviews: React.FC = () => {
  // Extract featured review and remaining reviews
  const featuredReview = REVIEWS.find(r => r.isFeatured) || REVIEWS[0];
  const otherReviews = REVIEWS.filter(r => !r.isFeatured);

  return (
    <section 
      id="reviews" 
      className="py-24 bg-[#0A0A0A] border-t border-[#878681]/15 relative"
    >
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#878681]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-[#878681] uppercase block">
            GENUINE CUSTOMER VOICE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F5F5F5] font-light leading-tight">
            Trusted by the <br />
            <span className="text-metallic font-semibold">Hyderabad Community</span>
          </h2>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C0C0C0] to-transparent mx-auto mt-4" />
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="titanium-glass border border-[#878681]/35 rounded-3xl p-8 sm:p-12 relative overflow-hidden text-left shadow-2xl"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
              <Quote className="w-40 h-40 transform rotate-180" />
            </div>

            <div className="relative z-10 space-y-6">
              {/* Star Rating & Verified Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#878681]/15 pb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                  <span className="text-xs font-mono font-bold text-white ml-2">5.0 SCORE</span>
                </div>
                
                <div className="inline-flex items-center gap-1.5 bg-emerald-950/45 border border-emerald-800/40 px-3 py-1 rounded-full text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest self-start sm:self-auto">
                  <CheckCircle className="w-3 h-3" />
                  <span>VERIFIED iPHONE CLIENT</span>
                </div>
              </div>

              {/* Review Text */}
              <blockquote className="text-lg sm:text-xl md:text-2xl font-serif text-white font-light italic leading-relaxed">
                "{featuredReview.text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4">
                <div className="w-12 h-12 rounded-full border border-[#878681]/40 flex items-center justify-center bg-gradient-to-tr from-[#121212] to-[#252525] font-serif font-bold text-lg text-[#F5F5F5]">
                  {featuredReview.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide uppercase">
                    {featuredReview.author}
                  </h4>
                  <p className="text-[10px] font-mono text-[#878681] uppercase tracking-widest mt-0.5">
                    Verified {featuredReview.device} Repair • {featuredReview.date}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Other Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {otherReviews.map((rev, idx) => (
            <div
              key={rev.id}
              className="chrome-border p-6 rounded-2xl flex flex-col justify-between text-left space-y-6 hover:border-[#878681]/35 transition-colors"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-xs text-[#878681] leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author footer */}
              <div className="flex items-center gap-3 border-t border-[#878681]/10 pt-4">
                <div className="w-8 h-8 rounded-full border border-[#878681]/25 flex items-center justify-center bg-[#121212] font-serif font-bold text-xs text-[#C0C0C0]">
                  {rev.author.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    {rev.author}
                  </h4>
                  <p className="text-[8px] font-mono text-[#878681] uppercase tracking-widest">
                    {rev.device} • {rev.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Review CTA */}
        <div className="mt-16 text-center">
          <p className="text-xs text-[#878681] tracking-wide">
            Had your device repaired by Mohd Shariq? We appreciate your five-star support on Google.
          </p>
          <a
            href={BUSINESS_INFO.mapCoordinatesLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white hover:text-[#C0C0C0] uppercase tracking-wider mt-4 hover:underline"
          >
            <span>Write a review on Google Maps</span>
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Reviews;
