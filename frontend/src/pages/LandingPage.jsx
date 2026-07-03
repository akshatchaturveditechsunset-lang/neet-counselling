import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/landing/Hero';
import Testimonials from '../components/landing/Testimonials';
import Footer from '../components/layout/Footer';
import LeadModal from '../components/landing/LeadModal';

export default function LandingPage() {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800 && !sessionStorage.getItem('leadCaptured')) {
        setShowModal(true);
        window.removeEventListener('scroll', handleScroll);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-brand-light min-h-screen">
      <Navbar onOpenModal={() => setShowModal(true)} />
      <Hero onOpenModal={() => setShowModal(true)} />
      
      <Testimonials />
      <Footer />
      <LeadModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}