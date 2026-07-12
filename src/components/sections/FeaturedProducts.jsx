import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <motion.h4 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-aqua font-semibold tracking-wider uppercase mb-3"
            >
              Our Range
            </motion.h4>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-bold text-gray-900"
            >
              Featured Products
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <Link to="/products" className="group flex items-center text-primary font-medium hover:text-blue-700 transition-colors">
              View All Products
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.slice(0, 4).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -15 }}
              className="group bg-brand-bg rounded-2xl p-6 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="relative h-64 w-full mb-8 flex justify-center items-center">
                <motion.img 
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4 + (index % 3), repeat: Infinity, ease: "easeInOut" }}
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-auto object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.15)] group-hover:scale-110 group-hover:drop-shadow-[0_20px_20px_rgba(0,0,0,0.25)] transition-all duration-500"
                />
                <div className="absolute top-0 left-0">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold text-gray-900 bg-gradient-to-r ${product.color}`}>
                    {product.category}
                  </span>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-4 flex-grow">{product.shortDescription}</p>
              
              <Link 
                to={`/products?id=${product.id}`}
                className="w-full py-3 px-4 rounded-xl font-medium text-center border border-gray-200 text-gray-700 hover:bg-primary hover:text-white hover:border-primary transition-colors duration-300 mt-auto"
              >
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link to="/products" className="inline-flex items-center text-primary font-medium hover:text-blue-700 transition-colors">
            View All Products
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
