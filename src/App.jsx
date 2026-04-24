import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import FloatingBlobs from './components/FloatingBlobs';

export default function App() {
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'signin' });

  const openAuthModal = (mode) => {
    setAuthModal({ isOpen: true, mode });
  };

  const closeAuthModal = () => {
    setAuthModal({ isOpen: false, mode: 'signin' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFAF5] via-white to-[#F9F6F3]">
      <FloatingBlobs />
      <Navbar onSignInClick={() => openAuthModal('signin')} onSignUpClick={() => openAuthModal('signup')} />
      <Hero onExploreClick={() => openAuthModal('signup')} />
      <Features />
      <Courses />
      <Stats />
      <Testimonials />
      <CTA onGetStartedClick={() => openAuthModal('signup')} />
      <Footer />
      <AuthModal isOpen={authModal.isOpen} mode={authModal.mode} onClose={closeAuthModal} />
    </div>
  );
}
