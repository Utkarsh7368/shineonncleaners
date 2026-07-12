import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';
import logo from '../../assets/logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled 
          ? "bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm py-2" 
          : "bg-transparent py-3"
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            <Link to="/" className="z-50 flex items-center -mt-1.5">
              <img src={logo} alt="ShineOnn Logo" className="h-16 w-auto object-contain" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-primary",
                    location.pathname === link.path ? "text-primary" : "text-gray-700"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/products"
                className="px-6 py-2.5 bg-primary text-white text-sm font-bold rounded-full hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300"
              >
                Explore Products
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden z-50 text-gray-900 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-4 pb-6 flex flex-col md:hidden"
          >
            <div className="flex flex-col space-y-6 text-center mt-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name}
                  to={link.path} 
                  className="text-2xl font-bold text-gray-900 hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/products"
                className="mt-8 px-8 py-4 bg-primary text-white text-lg font-bold rounded-full mx-auto shadow-lg"
              >
                Explore Products
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
