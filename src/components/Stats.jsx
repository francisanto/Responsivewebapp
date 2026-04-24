import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { number: 500, label: 'K+ Active Learners', suffix: 'K' },
  { number: 1000, label: 'Expert Courses', suffix: '' },
  { number: 50, label: 'Learning Categories', suffix: '' },
  { number: 98, label: 'Success Rate', suffix: '%' },
];

const Counter = ({ target, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let interval;
    if (count < target) {
      interval = setInterval(() => {
        setCount((prev) => Math.min(prev + target / 50, target));
      }, 30);
    }
    return () => clearInterval(interval);
  }, [target]);

  return (
    <div className="text-4xl sm:text-5xl font-bold text-[#2EA334]">
      {Math.floor(count)}
      <span>{suffix}</span>
    </div>
  );
};

export default function Stats() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="rounded-3xl p-6 sm:p-10 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2EA334]">
                  <Counter target={stat.number} suffix={stat.suffix} />
                </div>
                <p className="text-gray-600 mt-3 text-sm sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Decorative Blobs */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-[#2EA334]/5 rounded-full blur-3xl -z-10"
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
}
