/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';
import { Phone, MapPin, Star, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavClick: (targetId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (targetId: string) => {
    setMobileMenuOpen(false);
    onNavClick(targetId);
  };

  return (
    <>
      <nav 
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileMenuOpen 
            ? 'bg-[#0A0A0A]/90 backdrop-blur-md py-4 border-b border-[#878681]/25 shadow-2xl' 
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Group */}
            <div className="flex flex-col">
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  handleLinkClick('');
                }}
                className="group flex items-center gap-2"
              >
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
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-[#F5F5F5]">
              <button onClick={() => handleLinkClick('services')} className="hover:text-[#C0C0C0] transition-colors relative group py-2">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C0C0C0] transition-all group-hover:w-full"></span>
              </button>
              <button onClick={() => handleLinkClick('about')} className="hover:text-[#C0C0C0] transition-colors relative group py-2">
                About
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C0C0C0] transition-all group-hover:w-full"></span>
              </button>
              <button onClick={() => handleLinkClick('portfolio')} className="hover:text-[#C0C0C0] transition-colors relative group py-2">
                Portfolio
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C0C0C0] transition-all group-hover:w-full"></span>
              </button>
              <button onClick={() => handleLinkClick('estimator')} className="hover:text-[#C0C0C0] transition-colors relative group py-2 text-[#C0C0C0]">
                Diagnostics
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#F5F5F5] transition-all group-hover:w-full"></span>
              </button>
              <button onClick={() => handleLinkClick('gallery')} className="hover:text-[#C0C0C0] transition-colors relative group py-2">
                Gallery
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C0C0C0] transition-all group-hover:w-full"></span>
              </button>
              <button onClick={() => handleLinkClick('contact')} className="hover:text-[#C0C0C0] transition-colors relative group py-2">
                Contact
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C0C0C0] transition-all group-hover:w-full"></span>
              </button>
            </div>

            {/* Desktop CTA & Star Badge */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-1.5 bg-[#121212] border border-[#878681]/30 py-1 px-2.5 rounded-full text-[10px] font-semibold text-white tracking-widest font-mono">
                <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                <span>5.0 GOOGLE RATING</span>
              </div>
              
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="titanium-shine flex items-center gap-2 bg-[#F5F5F5] text-[#0A0A0A] hover:bg-[#C0C0C0] px-5 py-2.5 rounded text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-white/5 font-sans"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Mohd Shariq</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-3">
              <a 
                href={`tel:${BUSINESS_INFO.phone}`}
                className="p-2.5 bg-[#121212] border border-[#878681]/30 rounded text-white hover:text-[#C0C0C0]"
                aria-label="Call Business"
              >
                <Phone className="w-4.5 h-4.5" />
              </a>
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 text-[#F5F5F5] hover:text-[#C0C0C0] focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div 
          className={`md:hidden fixed inset-x-0 top-[73px] bottom-0 bg-[#0A0A0A] border-t border-[#878681]/25 z-40 transition-transform duration-500 ease-in-out flex flex-col justify-between p-8 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col space-y-6 text-center mt-4">
            <button 
              onClick={() => handleLinkClick('services')} 
              className="text-lg font-medium tracking-widest text-[#F5F5F5] uppercase py-2 hover:text-[#C0C0C0] transition-colors"
            >
              Services
            </button>
            <button 
              onClick={() => handleLinkClick('about')} 
              className="text-lg font-medium tracking-widest text-[#F5F5F5] uppercase py-2 hover:text-[#C0C0C0] transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => handleLinkClick('portfolio')} 
              className="text-lg font-medium tracking-widest text-[#F5F5F5] uppercase py-2 hover:text-[#C0C0C0] transition-colors"
            >
              Portfolio
            </button>
            <button 
              onClick={() => handleLinkClick('estimator')} 
              className="text-lg font-semibold tracking-widest text-[#C0C0C0] uppercase py-2 hover:text-white transition-colors"
            >
              Repair Estimator
            </button>
            <button 
              onClick={() => handleLinkClick('gallery')} 
              className="text-lg font-medium tracking-widest text-[#F5F5F5] uppercase py-2 hover:text-[#C0C0C0] transition-colors"
            >
              Gallery
            </button>
            <button 
              onClick={() => handleLinkClick('contact')} 
              className="text-lg font-medium tracking-widest text-[#F5F5F5] uppercase py-2 hover:text-[#C0C0C0] transition-colors"
            >
              Contact Us
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 border-t border-[#878681]/15 pt-8">
            <div className="flex items-center gap-1.5 text-xs text-yellow-500 tracking-wider">
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <Star className="w-4 h-4 fill-current" />
              <span className="text-white font-mono font-bold ml-1">5.0 RATING</span>
            </div>
            
            <a 
              href={`tel:${BUSINESS_INFO.phone}`}
              className="w-full text-center bg-[#F5F5F5] text-black py-4 rounded font-bold uppercase tracking-widest text-xs shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call 08096809456</span>
            </a>
            
            <span className="text-[10px] text-[#878681] text-center uppercase tracking-widest font-mono">
              Lakdikapul, Hyderabad
            </span>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
