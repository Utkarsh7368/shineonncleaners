import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ShieldCheck, Droplet } from 'lucide-react';

export default function ProductModal({ product, isOpen, onClose }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col relative"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-600 hover:text-white shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="overflow-y-auto flex-grow">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image Section */}
                  <div className={`h-[300px] md:h-auto bg-gradient-to-br ${product.color} p-8 flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover rounded-2xl shadow-xl relative z-10"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-8 md:p-10">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-gray-900 bg-gradient-to-r ${product.color} mb-4`}>
                      {product.category}
                    </span>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h2>
                    <p className="text-gray-600 mb-6 text-lg">{product.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                        <ShieldCheck className="w-5 h-5 mr-2 text-primary" />
                        Key Benefits
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle2 className="w-5 h-5 text-accent-green mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                        <Droplet className="w-5 h-5 mr-2 text-aqua" />
                        Suitable For
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.suitableFor.map((surface, i) => (
                          <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                            {surface}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-3">Available Sizes</h3>
                      <div className="flex flex-wrap gap-3">
                        {product.sizes.map((size, i) => (
                          <span key={i} className="border border-gray-200 text-gray-800 px-4 py-2 rounded-xl text-sm font-semibold">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-gray-100">
                      <button className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
