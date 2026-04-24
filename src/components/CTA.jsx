import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA({ onGetStartedClick }) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#2EA334]/10 to-[#2EA334]/5 rounded-3xl blur-2xl"
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
        />

        <motion.div
          className="relative bg-gradient-to-br from-[#0d4a1a] via-[#2EA334] to-[#1a7c2c] rounded-3xl p-16 sm:p-24 text-center shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl sm:text-6xl font-black text-white mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to Transform Your Future?
          </motion.h2>

          <motion.p
            className="text-xl sm:text-2xl text-white/95 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Join thousands of learners achieving their goals with Ocourse. Start your journey today and unlock unlimited potential.
          </motion.p>

          <motion.button
            onClick={onGetStartedClick}
            className="px-10 py-4 bg-white text-[#0d4a1a] font-bold rounded-full flex items-center justify-center gap-3 shadow-2xl mx-auto group text-lg"
            whileHover={{
              scale: 1.08,
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Get Started Free
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative Blobs */}
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-[#2EA334]/5 rounded-full blur-3xl -z-10"
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
}
