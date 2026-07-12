import { Droplet, ShieldCheck, Wind, Zap, CheckCircle, Sparkles } from 'lucide-react';

import product1 from '../assets/products/toilet_cleaner.png';
import product2 from '../assets/products/glass_cleaner.png';
import product3 from '../assets/products/floor_cleaner.png';
import product4 from '../assets/products/fabric_whitener.png';

export const products = [
  {
    id: 'p1',
    name: 'Advanced Toilet Cleaner',
    category: 'Toilet',
    shortDescription: 'Kills 99.9% germs and removes tough stains.',
    description: 'ShineOnn Advanced Toilet Cleaner is specially formulated to cling to the bowl, destroying tough stains and killing 99.9% of germs. Its color-changing action lets you know it is working.',
    benefits: ['10X Stain Removal', 'Kills 99.9% Germs', 'Leaves a fresh scent', 'Color changing formula'],
    suitableFor: ['Ceramic Toilets', 'Indian Toilets', 'Western Toilets'],
    sizes: ['500ml', '1L', '5L'],
    image: product1,
    color: 'from-blue-500 to-blue-700'
  },
  {
    id: 'p2',
    name: 'Sparkle Glass Cleaner',
    category: 'Glass',
    shortDescription: 'Streak-free shine for all glass surfaces.',
    description: 'Get crystal clear windows, mirrors, and glass surfaces with our streak-free formula. Cuts through grease and grime instantly without leaving any residue.',
    benefits: ['Streak-free shine', 'Cuts grease instantly', 'Ammonia-free', 'Fresh aqua fragrance'],
    suitableFor: ['Windows', 'Mirrors', 'Glass Tables', 'Car Windows'],
    sizes: ['250ml', '500ml'],
    image: product2,
    color: 'from-aqua to-blue-400'
  },
  {
    id: 'p3',
    name: 'White Floor Cleaner',
    category: 'Floor',
    shortDescription: 'Tough on dirt, gentle on floors.',
    description: 'A powerful floor cleaner that removes sticky messes and daily dirt, leaving behind a vibrant scent. Safe for all sealed hard floors.',
    benefits: ['Removes tough stains', 'Long-lasting fragrance', 'Safe for kids and pets', 'No sticky residue'],
    suitableFor: ['Tiles', 'Marble', 'Granite', 'Sealed Wood'],
    sizes: ['1L', '2L', '5L'],
    image: product3,
    color: 'from-yellow-400 to-orange-500'
  },
  {
    id: 'p4',
    name: 'Aala Fabric Whitener',
    category: 'Laundry',
    shortDescription: 'Restores the brilliant white to your fabrics.',
    description: 'Instantly removes tough stains and restores the brilliant whiteness to your clothes. Gentle on fabrics but tough on dirt, making your whites look new again.',
    benefits: ['Removes tough stains', 'Restores brilliant white', 'Gentle on fabrics', 'Fast-acting'],
    suitableFor: ['Cotton', 'Linen', 'White Shirts', 'Towels'],
    sizes: ['200ml', '500ml', '1L'],
    image: product4,
    color: 'from-red-500 to-red-700'
  }
];

export const reasons = [
  {
    id: 1,
    title: 'Powerful Cleaning',
    description: 'Advanced formulations that cut through the toughest dirt and grime instantly.',
    icon: Zap,
  },
  {
    id: 2,
    title: 'Kills 99.9% Germs',
    description: 'Provides superior hygiene protection for your family against harmful bacteria.',
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: 'Long Lasting Freshness',
    description: 'Infused with premium fragrances that leave your home smelling fresh all day.',
    icon: Wind,
  },
  {
    id: 4,
    title: 'Safe Formula',
    description: 'Carefully balanced pH levels ensure it is tough on stains but safe for surfaces.',
    icon: Droplet,
  },
  {
    id: 5,
    title: 'Trusted Quality',
    description: 'Manufactured by KK Enterprises with stringent quality control standards.',
    icon: CheckCircle,
  },
  {
    id: 6,
    title: 'Sparkling Results',
    description: 'Leaves no residue behind, just a brilliant streak-free shine every time.',
    icon: Sparkles,
  }
];

export const faqs = [
  {
    question: "Are ShineOnn products safe to use around pets and children?",
    answer: "Yes, when used as directed. Our products are formulated to be safe for household use. However, like all cleaning products, they should be stored out of reach of children and pets, and surfaces should be allowed to dry before contact."
  },
  {
    question: "Can I use the Floor Cleaner on wooden floors?",
    answer: "Our Citrus Floor Cleaner is safe for sealed wooden floors. We recommend diluting it as per the instructions and using a well-wrung mop to avoid excessive moisture."
  },
  {
    question: "Do you offer bulk packaging for commercial use?",
    answer: "Yes, KK Enterprises manufactures ShineOnn products in 5L and 10L bulk packaging specifically designed for commercial, office, and hospital use. Contact us for B2B pricing."
  },
  {
    question: "Are your bottles recyclable?",
    answer: "Absolutely! Sustainability is important to us. All our bottles are made from 100% recyclable high-density polyethylene (HDPE)."
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Homeowner",
    comment: "The advanced toilet cleaner is a lifesaver. It removes hard water stains instantly. I've tried many brands, but ShineOnn is by far the most effective.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Restaurant Owner",
    comment: "We use the Multi-Surface Degreaser in our commercial kitchen. It cuts through tough oil spots on the chimney like magic. Highly recommended for heavy duty cleaning.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    name: "Anita Desai",
    role: "Working Professional",
    comment: "The floor cleaner leaves my house smelling like fresh lemons for hours. I love that it doesn't leave a sticky residue behind like other brands do.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
  }
];
