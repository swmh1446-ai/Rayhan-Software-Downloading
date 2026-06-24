/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Estimator from './components/Estimator';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Assistant from './components/Assistant';

function App() {
  const scrollToSection = (targetId: string) => {
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.getElementById(targetId);
    if (element) {
      // Offset calculation for the fixed navbar (approx 80px)
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Attempt to push to history hash gracefully without disrupting sandbox
      try {
        window.history.pushState(null, '', `#${targetId}`);
      } catch (err) {
        // Ignore SecurityError or sandbox restrictions
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] font-sans text-[#F5F5F5] selection:bg-[#878681]/30 selection:text-[#F5F5F5] scroll-smooth relative">
      {/* Premium Glassmorphism Navbar */}
      <Navbar onNavClick={scrollToSection} />
      
      {/* Master Informational Sections */}
      <main>
        {/* Hero Section */}
        <Hero onNavClick={scrollToSection} />
        
        {/* Services Showcase */}
        <Services onSelectServiceForEstimate={(serviceName) => {
          scrollToSection('estimator');
        }} />
        
        {/* Detailed About Section */}
        <About />
        
        {/* Professional Portfolio Case Studies */}
        <Portfolio />
        
        {/* Interactive Estimator Diagnostics */}
        <Estimator />
        
        {/* Premium Repair Gallery */}
        <Gallery />
        
        {/* Why Choose Us Principles */}
        <Features />
        
        {/* Customer Testimonials & Reviews */}
        <Reviews />
        
        {/* Contact Desk, Opening Hours, Map Section */}
        <Contact />
      </main>

      {/* Luxury Footer */}
      <Footer onLinkClick={scrollToSection} />
      
      {/* Interactive AI Tech Diagnostics Troubleshooter Overlay */}
      <Assistant />
    </div>
  );
}

export default App;
