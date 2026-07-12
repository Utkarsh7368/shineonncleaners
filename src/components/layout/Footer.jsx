import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Send } from 'lucide-react';
import { FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import logo from '../../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & About */}
          <div>
            <Link to="/" className="block mb-6">
              <img src={logo} alt="ShineOnn Logo" className="h-24 w-auto object-contain rounded-md" />
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium cleaning solutions for the modern home. Manufactured by KK Enterprises with a commitment to quality and hygiene.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/shineonn_cleaners?igsh=MnVwOG1hYjZhOThh" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-aqua transition-colors">Home</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-aqua transition-colors">Our Products</Link></li>
              <li><a href="/#about" className="text-gray-400 hover:text-aqua transition-colors">About Us</a></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-aqua transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-aqua mr-3 flex-shrink-0 mt-1" />
                <div className="flex flex-col">
                  <span className="text-gray-400">+91 9259800946</span>
                  <span className="text-gray-400">+91 9411435204</span>
                </div>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-aqua mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-400">k.k.shoneonncleaners@gmail.com</span>
              </li>
              <li className="flex items-start">
                <FaWhatsapp className="w-5 h-5 text-aqua mr-3 flex-shrink-0 mt-1" />
                <span className="text-gray-400">+91 9259800946</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Address */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Visit Us</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Akruti computer,<br />
              gauri ganj, dibiyapur<br />
              auraiya up
            </p>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} ShineOnn. All rights reserved.</p>
          <p className="mt-4 md:mt-0 flex items-center">
            A Kaustubh Kumar Enterprise <span className="text-red-500 mx-1">❤️</span>
          </p>
        </div>
      </div>
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919259800946" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>
    </footer>
  );
}
