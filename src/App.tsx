import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ScrollTransformation } from './components/ScrollTransformation';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { WhySection } from './components/WhySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const timer = window.setTimeout(refresh, 150);
    window.addEventListener('load', refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <HeroSection />
        <ScrollTransformation />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <ProcessSection />
        <WhySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
