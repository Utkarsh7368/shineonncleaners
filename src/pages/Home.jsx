import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import FeaturedProducts from '../components/sections/FeaturedProducts';
import HowItWorks from '../components/sections/HowItWorks';
import Statistics from '../components/sections/Statistics';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import CallToAction from '../components/sections/CallToAction';

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <WhyChooseUs />
      <FeaturedProducts />
      <HowItWorks />
      <Statistics />
      <Testimonials />
      <FAQ />
      <CallToAction />
    </div>
  );
}
