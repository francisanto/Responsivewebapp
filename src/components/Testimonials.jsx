import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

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

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Web Developer",
    content: "Ocourse completely transformed my career. The courses are so well-structured and the instructors are amazing!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    name: "Mike Chen",
    role: "Product Designer",
    content: "From zero to landing my first design job in 6 months. Best investment for my career ever!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    name: "Emma Davis",
    role: "Data Scientist",
    content: "The community support and lifetime access make this platform incredible. I'm constantly learning!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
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
            What Learners Say
          </h2>
          <p className="text-xl text-gray-700 font-light leading-relaxed">
            Join thousands of successful learners
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -12, boxShadow: '0 40px 80px rgba(46, 163, 52, 0.15)' }}
              className="p-10 bg-gradient-to-br from-white to-[#F9F8F7] rounded-3xl border border-white/60 hover:border-[#2EA334]/30 transition-all shadow-xl hover:shadow-2xl backdrop-blur-sm"
            >
              {/* Rating */}
              <div className="flex gap-1.5 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-800 mb-8 leading-relaxed italic font-light text-lg">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                <motion.img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-[#2EA334]/20"
                  whileHover={{ scale: 1.15 }}
                />
                <div>
                  <p className="font-bold text-gray-950 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 font-light">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
