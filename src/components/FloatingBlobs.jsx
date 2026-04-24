import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-white via-[#FFFAF5] to-[#FFF8F0]">
      {/* Premium Blob 1 - Top Left */}
      <motion.div
        className="absolute top-0 -left-32 w-96 h-96 bg-gradient-to-br from-[#2EA334]/20 via-[#1a7c2c]/10 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -100, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Premium Blob 2 - Bottom Right */}
      <motion.div
        className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-gradient-to-tl from-[#2EA334]/15 via-[#1a7c2c]/10 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, -150, 0],
          y: [0, 150, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
      />

      {/* Premium Blob 3 - Center */}
      <motion.div
        className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-br from-[#F4EBDD]/30 via-[#E8DCC8]/20 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 5,
        }}
      />

      {/* Accent Blob - Top Right */}
      <motion.div
        className="absolute top-1/4 right-0 w-80 h-80 bg-gradient-to-bl from-[#2EA334]/10 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
      />
    </div>
  );
}
