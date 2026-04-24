import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onSignInClick, onSignUpClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-xl shadow-2xl' : 'bg-white/10 backdrop-blur-md'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#2EA334] to-[#24a31a] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">O</span>
            </div>
            <span className="text-xl font-bold text-[#2EA334] hidden sm:inline">Ocourse</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'Courses', 'Features', 'About'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-800 font-semibold relative group text-sm tracking-tight"
                whileHover={{ color: '#1a7c2c' }}
              >
                {item}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#2EA334] to-[#1a7c2c] rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
              </motion.a>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              onClick={onSignInClick}
              className="px-6 py-2 text-[#2EA334] font-semibold rounded-full hover:bg-[#F4EBDD] transition"
              whileHover={{ scale: 1.05, backgroundColor: '#F4EBDD' }}
              whileTap={{ scale: 0.95 }}
            >
              Sign In
            </motion.button>
            <motion.button
              onClick={onSignUpClick}
              className="px-8 py-2 bg-gradient-to-r from-[#2EA334] via-[#1a7c2c] to-[#0d4a1a] text-white font-bold rounded-full shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.08, boxShadow: '0 20px 40px rgba(46, 163, 52, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-3 border-t border-gray-100">
            {['Home', 'Courses', 'Features', 'About'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block px-4 py-2 text-gray-700 hover:bg-[#F4EBDD] rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-2 flex gap-2">
              <button
                onClick={() => {
                  onSignInClick();
                  setIsOpen(false);
                }}
                className="flex-1 px-4 py-2 text-[#2EA334] font-semibold rounded-full hover:bg-[#F4EBDD]"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  onSignUpClick();
                  setIsOpen(false);
                }}
                className="flex-1 px-4 py-2 bg-[#2EA334] text-white font-semibold rounded-full"
              >
                Sign Up
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
