import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (custom) => ({
    opacity: 1,
    y: 0,
    transition: { delay: custom * 0.05, duration: 0.5 },
  }),
};

// 3D Card variants
const card3DVariants = (index) => ({
  hidden: { opacity: 0, rotateY: -20, z: -100 },
  visible: {
    opacity: 1,
    rotateY: 0,
    z: 0,
    transition: { delay: index * 0.15, duration: 0.8, ease: 'easeOut' },
  },
});

export default function Hero({ onExploreClick }) {
  const title = "Learn Skills That Shape Your Future";
  const words = title.split(' ');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-32 pb-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-white via-[#FFFAF5] to-[#FFF8F0]" style={{ perspective: '1200px' }}>
      {/* Premium Gradient Blobs with Parallax */}
      <motion.div
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-[#2EA334]/15 via-[#1a7c2c]/10 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ y: scrollY * 0.5 }}
      />
      <motion.div
        className="absolute bottom-20 left-0 w-96 h-96 bg-gradient-to-tr from-[#F4EBDD]/30 via-[#E8DCC8]/20 to-transparent rounded-full blur-3xl"
        animate={{
          x: [0, -50, 0],
          y: [0, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        style={{ y: scrollY * 0.3 }}
      />

      {/* 3D Floating Cards Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[0, 1, 2].map((idx) => (
          <motion.div
            key={idx}
            className="absolute rounded-2xl border border-[#2EA334]/20 bg-white/5 backdrop-blur-sm p-6 shadow-2xl"
            style={{
              width: 200 + idx * 50,
              height: 200 + idx * 50,
              left: `${20 + idx * 25}%`,
              top: `${10 + idx * 15}%`,
              perspective: '1000px',
            }}
            animate={{
              rotateX: [0, 360],
              rotateZ: [-5 + idx * 5, 5 - idx * 5, -5 + idx * 5],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 12 + idx * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              staggerChildren: 0.1,
            }}
          >
            <div className="w-full h-full bg-gradient-to-br from-[#2EA334]/10 to-transparent rounded-lg" />
          </motion.div>
        ))}
      </div>

      <motion.div
        className="max-w-4xl mx-auto relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ perspective: '1000px' }}
      >
        {/* Main Title with Word Reveal & 3D Effect */}
        <motion.h1 
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-950 mb-8 leading-tight tracking-tight"
          style={{ 
            rotateX: scrollY > 0 ? Math.min(scrollY * 0.05, 10) : 0,
            transformStyle: 'preserve-3d',
          }}
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              custom={index}
              variants={wordVariants}
              className="inline-block mr-4 bg-gradient-to-r from-[#0d4a1a] via-[#2EA334] to-[#1a7c2c] bg-clip-text text-transparent"
              whileHover={{
                scale: 1.1,
                rotateZ: [-2, 2, -2],
                textShadow: '0 0 20px rgba(46, 163, 52, 0.3)',
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle with Parallax */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl text-gray-700 mb-10 max-w-3xl leading-relaxed font-light tracking-wide"
          style={{ y: scrollY * 0.2 }}
        >
          Master new abilities with world-class instructors and comprehensive courses designed for your success. Join 500K+ learners transforming their careers.
        </motion.p>

        {/* CTA Buttons with 3D Effect */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <motion.button
            onClick={onExploreClick}
            className="px-10 py-4 bg-gradient-to-r from-[#2EA334] via-[#1a7c2c] to-[#0d4a1a] text-white font-bold rounded-full shadow-2xl flex items-center justify-center gap-3 group text-lg"
            whileHover={{
              scale: 1.08,
              boxShadow: '0 30px 60px rgba(46, 163, 52, 0.4)',
              rotateY: 5,
            }}
            whileTap={{ scale: 0.95 }}
            style={{ perspective: '1000px' }}
          >
            Start Learning Today
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </motion.button>

          <motion.button
            className="px-10 py-4 border-2 border-[#2EA334] text-[#2EA334] font-bold rounded-full hover:bg-[#F4EBDD] transition text-lg"
            whileHover={{ 
              scale: 1.08, 
              backgroundColor: '#F4EBDD', 
              boxShadow: '0 10px 30px rgba(46, 163, 52, 0.2)',
              rotateY: -5,
            }}
            whileTap={{ scale: 0.95 }}
            style={{ perspective: '1000px' }}
          >
            Explore Courses
          </motion.button>
        </motion.div>

        {/* Stats removed from Hero to avoid duplication; main Stats section renders below */}

        {/* Scroll Indicator with 3D Animation */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-600 font-semibold uppercase tracking-widest">Scroll to explore</span>
            <motion.div
              animate={{ rotateZ: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-[#2EA334] rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [2, 8, 2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-2 bg-[#2EA334] rounded-full mt-2"
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
