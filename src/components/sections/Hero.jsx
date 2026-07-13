import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import glassCleanerImg from '../../assets/products/glass_cleaner.png';
import floorCleanerImg from '../../assets/products/floor_cleaner.png';
import toiletCleanerImg from '../../assets/products/toilet_cleaner.png';
import fabricWhitenerImg from '../../assets/products/fabric_whitener.png';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-bg pt-20 pb-24">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" />
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-aqua/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-[-10%] left-[20%] w-[500px] h-[500px] bg-accent-green/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '4s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6"
            >
              <div className="flex text-accent-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700">Trusted by Homes & Businesses</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-gray-900">
              Powerful Cleaning. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-aqua">Sparkling Results.</span><br/>
              Every Single Day.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg">
              Experience the next generation of home hygiene. Premium formulation that kills 99.9% germs while leaving a long-lasting fresh fragrance.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary hover:bg-blue-700 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Explore Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary bg-white hover:bg-gray-50 border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* Right Content - True 3D Floating Bottles */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[400px] lg:h-[600px] w-full mt-12 lg:mt-0"
          >
            {/* Third bottle (Toilet Cleaner) */}
            <motion.div 
              animate={{ y: [-10, 10, -10], rotateZ: [2, -2, 2] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 lg:top-8 left-0 lg:left-8 z-10"
            >
              <img 
                src={toiletCleanerImg} 
                alt="Toilet Cleaner"
                className="h-[160px] lg:h-[240px] w-auto object-contain filter drop-shadow-[0_15px_15px_rgba(59,130,246,0.2)] drop-shadow-[0_20px_20px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            {/* Main Product bottle (Glass Cleaner) */}
            <motion.div 
              animate={{ y: [15, -15, 15], rotateZ: [-2, 2, -2] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 lg:top-10 right-4 lg:right-24 z-20"
            >
              <img 
                src={glassCleanerImg} 
                alt="Glass Cleaner"
                className="h-[260px] lg:h-[380px] w-auto object-contain filter drop-shadow-[0_20px_20px_rgba(0,194,203,0.15)] drop-shadow-[0_30px_30px_rgba(0,0,0,0.25)] hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            {/* Secondary bottle (Floor Cleaner) */}
            <motion.div 
              animate={{ y: [-15, 15, -15], rotateZ: [3, -3, 3] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-12 lg:bottom-16 left-12 lg:left-16 z-30"
            >
              <img 
                src={floorCleanerImg} 
                alt="Floor Cleaner"
                className="h-[200px] lg:h-[280px] w-auto object-contain filter drop-shadow-[0_15px_15px_rgba(255,209,102,0.15)] drop-shadow-[0_20px_20px_rgba(0,0,0,0.25)] hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            {/* Fourth bottle (Fabric Whitener) */}
            <motion.div 
              animate={{ y: [12, -12, 12], rotateZ: [-4, 4, -4] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 lg:bottom-12 right-2 lg:right-10 z-40"
            >
              <img 
                src={fabricWhitenerImg} 
                alt="Fabric Whitener"
                className="h-[150px] lg:h-[220px] w-auto object-contain filter drop-shadow-[0_15px_15px_rgba(239,68,68,0.15)] drop-shadow-[0_20px_20px_rgba(0,0,0,0.25)] hover:scale-105 transition-transform duration-500"
              />
            </motion.div>

            {/* Decorative Sparkles */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 right-10 text-aqua/50"
            >
              <Sparkles className="w-16 h-16" />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
