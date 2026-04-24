import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, TrendingUp, Zap, BookOpen, Target } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const features = [
  {
    icon: Award,
    title: "Expert Instructors",
    description: "Learn from industry professionals with years of experience",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Access job opportunities and career advancement resources",
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Connect with thousands of learners worldwide",
  },
  {
    icon: BookOpen,
    title: "Lifetime Access",
    description: "Learn at your own pace with unlimited course access",
  },
  {
    icon: Zap,
    title: "Fast Learning",
    description: "Efficient structured courses designed for quick mastery",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Monitor progress with detailed analytics and insights",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl sm:text-6xl font-black text-gray-950 mb-6 bg-gradient-to-r from-[#0d4a1a] to-[#2EA334] bg-clip-text text-transparent">
            Why Choose Ocourse?
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
            Everything you need to succeed in your learning journey
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  y: -16,
                  boxShadow: '0 40px 80px rgba(46, 163, 52, 0.15)',
                }}
                className="p-10 bg-gradient-to-br from-white to-[#F9F8F7] rounded-3xl border border-white/60 hover:border-[#2EA334]/30 transition-all shadow-xl hover:shadow-2xl group backdrop-blur-sm"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#2EA334]/25 to-[#1a7c2c]/15 rounded-2xl flex items-center justify-center mb-6 group-hover:from-[#2EA334]/35 group-hover:to-[#1a7c2c]/25 transition"
                  whileHover={{ rotate: 20, scale: 1.15 }}
                >
                  <Icon className="w-8 h-8 text-[#0d4a1a]" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-950 mb-3">{feature.title}</h3>
                <p className="text-gray-700 font-light leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
