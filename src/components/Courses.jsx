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

const courses = [
  {
    id: 1,
    title: "Web Development Mastery",
    description: "HTML, CSS, JavaScript, React & more",
    image: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviews: 2400,
    students: "15K",
    category: "Popular",
    bgGradient: "from-blue-400/20 to-cyan-400/20"
  },
  {
    id: 2,
    title: "UI/UX Design Pro",
    description: "Create stunning user interfaces",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    reviews: 1800,
    students: "12K",
    category: "Trending",
    bgGradient: "from-pink-400/20 to-rose-400/20"
  },
  {
    id: 3,
    title: "App Development",
    description: "React Native & Mobile Development",
    image: "https://images.unsplash.com/photo-1512941691920-25bef6c13f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviews: 890,
    students: "8K",
    category: "New",
    bgGradient: "from-purple-400/20 to-blue-400/20"
  },
  {
    id: 4,
    title: "Data Science & Analytics",
    description: "Python, Machine Learning & More",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.6,
    reviews: 1500,
    students: "10K",
    category: "Popular",
    bgGradient: "from-orange-400/20 to-red-400/20"
  },
  {
    id: 5,
    title: "Digital Marketing Pro",
    description: "SEO, Social Media & Content Strategy",
    image: "https://images.unsplash.com/photo-1460925895917-adf4e565db57?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    reviews: 1200,
    students: "9K",
    category: "Trending",
    bgGradient: "from-green-400/20 to-emerald-400/20"
  },
  {
    id: 6,
    title: "Business & Entrepreneurship",
    description: "Start and grow your business",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    reviews: 950,
    students: "7K",
    category: "New",
    bgGradient: "from-yellow-400/20 to-amber-400/20"
  },
];

export default function Courses() {
  return (
    <section id="courses" className="py-20 px-4 sm:px-6 lg:px-8">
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
            Popular Courses
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-light leading-relaxed">
            Trending learning paths from our community
          </p>
        </motion.div>

        {/* Courses Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {courses.map((course) => (
            <motion.div
              key={course.id}
              variants={cardVariants}
              whileHover={{ y: -20 }}
              className="group relative rounded-3xl overflow-hidden bg-white/70 backdrop-blur-md border border-white/50 hover:border-[#2EA334]/20 transition-all shadow-xl hover:shadow-2xl"
            >
              {/* Course Image */}
              <div className={`relative h-52 bg-gradient-to-br ${course.bgGradient} overflow-hidden border-b border-white/30`}>
                <motion.img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500 brightness-100 hover:brightness-110"
                  whileHover={{ scale: 1.25 }}
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/40" />
                <motion.div
                  className="absolute top-5 right-5 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-[#0d4a1a] shadow-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {course.category}
                </motion.div>
              </div>

              {/* Course Content */}
              <div className="p-7">
                <h3 className="text-xl font-bold text-gray-950 mb-2">{course.title}</h3>
                <p className="text-gray-700 mb-5 font-light leading-relaxed">{course.description}</p>

                {/* Rating & Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-700 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-gray-950">{course.rating}</span>
                    <span className="text-gray-600">({course.reviews.toLocaleString()})</span>
                  </div>
                  <span>•</span>
                  <span className="text-gray-700">👥 {course.students}</span>
                </div>

                {/* Enroll Button */}
                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-[#2EA334]/80 to-[#1a7c2c]/80 text-white font-bold rounded-xl group-hover:from-[#2EA334] group-hover:to-[#1a7c2c] transition shadow-md hover:shadow-lg"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 15px 40px rgba(46, 163, 52, 0.3)',
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Enroll Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
