import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const points = [
    "Premium Formulation for deep cleaning",
    "Stringent Quality Control standards",
    "Continuous Innovation in hygiene",
    "Environmentally conscious packaging"
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="ShineOnn Cleaning Products"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-10 -right-10 glass-card p-6 w-64 hidden md:block"
            >
              <h3 className="text-4xl font-bold text-primary mb-2">6+</h3>
              <p className="text-gray-600 font-medium">Months of Fast-Growing Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-aqua font-semibold tracking-wider uppercase mb-3">Who is ShineOnn</h4>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Redefining Cleanliness for Modern Homes.
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              At ShineOnn, we believe that a clean space is the foundation for a healthy, happy life. Our mission is to provide powerful, safe, and effective cleaning solutions that take the effort out of your daily chores.
            </p>
            
            <div className="space-y-4 mb-8">
              {points.map((point, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="flex items-center space-x-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-accent-green" />
                  <span className="text-gray-700 font-medium">{point}</span>
                </motion.div>
              ))}
            </div>

            <div className="p-4 bg-brand-bg rounded-xl border border-blue-100">
              <p className="text-sm text-gray-600 italic">
                "ShineOnn is proudly manufactured by <strong className="text-primary">KK Enterprises</strong>, ensuring every drop meets the highest standards of quality."
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
