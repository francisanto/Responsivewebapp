import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User } from 'lucide-react';

export default function AuthModal({ isOpen, mode, onClose }) {
  const [activeMode, setActiveMode] = useState(mode);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert(`${activeMode === 'signin' ? 'Sign In' : 'Sign Up'} successful!`);
      onClose();
    }, 1500);
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: 20 },
  };

  const inputVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.1, duration: 0.4 },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl relative"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <motion.button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-5 h-5 text-gray-600" />
            </motion.button>

            {/* Mode Tabs */}
            <motion.div
              className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-full"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {['signin', 'signup'].map((m) => (
                <motion.button
                  key={m}
                  onClick={() => {
                    setActiveMode(m);
                    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                  }}
                  className={`flex-1 py-2 px-4 font-semibold rounded-full transition capitalize ${
                    activeMode === m
                      ? 'bg-[#2EA334] text-white'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {m === 'signin' ? 'Sign In' : 'Sign Up'}
                </motion.button>
              ))}
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.h2
                className="text-2xl font-bold text-gray-900 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {activeMode === 'signin' ? 'Welcome Back' : 'Join Ocourse'}
              </motion.h2>

              {/* Name Field (Sign Up Only) */}
              {activeMode === 'signup' && (
                <motion.div
                  className="mb-4"
                  custom={0}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2EA334] transition"
                    />
                  </div>
                </motion.div>
              )}

              {/* Email Field */}
              <motion.div
                className="mb-4"
                custom={activeMode === 'signup' ? 1 : 0}
                variants={inputVariants}
                initial="hidden"
                animate="visible"
              >
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2EA334] transition"
                    required
                  />
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div
                className="mb-4"
                custom={activeMode === 'signup' ? 2 : 1}
                variants={inputVariants}
                initial="hidden"
                animate="visible"
              >
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2EA334] transition"
                    required
                  />
                </div>
              </motion.div>

              {/* Confirm Password (Sign Up Only) */}
              {activeMode === 'signup' && (
                <motion.div
                  className="mb-6"
                  custom={3}
                  variants={inputVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2EA334] transition"
                      required
                    />
                  </div>
                </motion.div>
              )}

              {/* Forgot Password (Sign In Only) */}
              {activeMode === 'signin' && (
                <motion.a
                  href="#"
                  className="text-sm text-[#2EA334] hover:underline mb-6 block"
                  whileHover={{ x: 5 }}
                >
                  Forgot password?
                </motion.a>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#2EA334] to-[#24a31a] text-white font-bold rounded-xl transition disabled:opacity-70"
                whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(46, 163, 52, 0.3)' }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {loading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  />
                ) : activeMode === 'signin' ? (
                  'Sign In'
                ) : (
                  'Create Account'
                )}
              </motion.button>

              {/* Sign Up / Sign In Link */}
              <motion.p
                className="text-center text-gray-600 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {activeMode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
                <motion.button
                  type="button"
                  onClick={() => setActiveMode(activeMode === 'signin' ? 'signup' : 'signin')}
                  className="text-[#2EA334] font-bold hover:underline"
                  whileHover={{ x: 2 }}
                >
                  {activeMode === 'signin' ? 'Sign Up' : 'Sign In'}
                </motion.button>
              </motion.p>
            </motion.form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
