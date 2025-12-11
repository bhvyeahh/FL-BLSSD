"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, MapPin, Clock, ChevronRight, Scissors, ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Changed gradient from black to deep brown
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-gradient-to-b from-[#120505]/90 to-transparent">
      <div className="text-white font-bold text-2xl tracking-tighter uppercase flex items-center gap-2 font-heading">
        <Scissors className="w-6 h-6 text-red-600" />
        BLSSD <span className="text-gray-400">Barbershop</span>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-200 uppercase tracking-widest">
        <Link href="#" className="hover:text-red-500 transition-colors">Home</Link>
        <Link href="#about" className="hover:text-red-500 transition-colors">Story</Link>
        <Link href="#services" className="hover:text-red-500 transition-colors">Services</Link>
        <button className="bg-red-700 hover:bg-red-800 text-white px-6 py-2 uppercase tracking-wider font-bold transition-all">
          Book Now
        </button>
      </div>

      {/* Mobile Toggle */}
      <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Mobile Menu Overlay - Updated to Deep Brown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#1a0b0b] border-t border-white/10 flex flex-col p-6 gap-4 text-gray-300 md:hidden">
          <Link href="#" className="hover:text-red-500">Home</Link>
          <Link href="#about" className="hover:text-red-500">Story</Link>
          <Link href="#services" className="hover:text-red-500">Services</Link>
        </div>
      )}
    </nav>
  );
};

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    // Changed Main BG to Deep Brown (#120505)
    <main className="bg-[#120505] text-white min-h-screen font-sans selection:bg-red-900 selection:text-white overflow-hidden">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen w-full flex items-center">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          {/* Overlay changed to dark brown tint instead of pure black */}
          <div className="absolute inset-0 bg-[#120505]/60 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-6 md:px-12 pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <p className="text-gray-400 font-medium tracking-[0.2em] mb-4 uppercase">
              Welcome to BLSSD Barbershop
            </p>
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] tracking-tight mb-8 font-heading">
              Expert <br />
              Grooming. <br />
              <span className="text-gray-500">Distinct Style.</span>
            </h1>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest flex items-center gap-2 transition-all"
            >
              Book Appointment <ChevronRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* --- INFO STRIP --- */}
      {/* Changed to slightly lighter brown (#1a0b0b) for separation */}
      <section className="bg-[#1a0b0b] border-b border-white/5 relative z-30">
        <div className="container mx-auto px-6 md:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1} className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-red-600 mb-1">
                <MapPin className="w-5 h-5" />
                <span className="uppercase text-xs font-bold tracking-widest text-white">Location</span>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                73871 CA-111<br />
                Palm Desert, CA 92260<br />
                (Inside Maria&apos;s Alterations)
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-red-600 mb-1">
                <Clock className="w-5 h-5" />
                <span className="uppercase text-xs font-bold tracking-widest text-white">Hours</span>
              </div>
              <ul className="text-gray-400 text-sm space-y-1">
                <li className="flex justify-between w-full max-w-[200px]"><span>Tue - Fri:</span> <span>9am – 5:30pm</span></li>
                <li className="flex justify-between w-full max-w-[200px]"><span>Saturday:</span> <span>8:30am – 4pm</span></li>
                <li className="text-red-900/80 italic">Sun - Mon: Closed</li>
              </ul>
            </FadeIn>
            <FadeIn delay={0.3} className="flex flex-col justify-center items-start md:items-end gap-4">
               <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  <span className="text-xs uppercase tracking-widest font-bold text-gray-300">Booking Open</span>
               </div>
               <button className="bg-red-700 w-full md:w-auto hover:bg-red-800 text-white px-8 py-3 uppercase tracking-widest font-bold text-xs transition-all">
                 Book With Us
               </button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      {/* Deep Brown BG (#120505) */}
      <section id="services" className="py-24 bg-[#120505]">
        <div className="container mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="mb-12">
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-4 font-heading">
              Meet our Tailored <br />
              <span className="text-gray-500">Services for You</span>
            </h2>
            <p className="text-gray-400 font-bold text-sm tracking-wide">
              From Haircuts to Skin Treatments, We&apos;ve Got You.
            </p>
          </div>

          {/* Service "Slider" Visual */}
          <div className="relative w-full h-[500px] md:h-[600px] group overflow-hidden">
             {/* Main Image */}
             <div className="absolute inset-0">
               {/* Gradient overlay changed to brown-black */}
               <div className="absolute inset-0 bg-gradient-to-t from-[#120505] via-transparent to-transparent z-10" />
               <img 
                 src="https://framerusercontent.com/images/Y7Py3Sg1MFbIMXYa7ljJobzHw.webp" 
                 alt="Barber cutting hair" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
             </div>

             {/* Content Overlay */}
             <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20 flex flex-col md:flex-row justify-between items-end gap-6">
                <div>
                   <h3 className="text-4xl md:text-5xl font-bold text-white mb-2 font-heading">Haircuts</h3>
                </div>

                {/* Controls & CTA */}
                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                   {/* Fake Navigation Arrows */}
                   <div className="flex gap-4">
                      <button className="text-gray-500 hover:text-white transition-colors"><ArrowLeft className="w-6 h-6" /></button>
                      <div className="flex gap-2">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        <span className="w-2 h-2 bg-gray-700 rounded-full"></span>
                        <span className="w-2 h-2 bg-gray-700 rounded-full"></span>
                        <span className="w-2 h-2 bg-gray-700 rounded-full"></span>
                      </div>
                      <button className="text-white hover:text-red-500 transition-colors"><ArrowRight className="w-6 h-6" /></button>
                   </div>
                   
                   <button className="hidden md:flex border border-white/30 hover:bg-white hover:text-black text-white px-6 py-2 text-xs font-bold uppercase tracking-widest transition-all items-center gap-2">
                      Browse All Services <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
             </div>
          </div>
          
          {/* Mobile CTA Button (visible only on mobile) */}
          <div className="mt-6 md:hidden">
            <button className="w-full border border-white/30 hover:bg-white hover:text-black text-white px-6 py-4 text-xs font-bold uppercase tracking-widest transition-all flex justify-center items-center gap-2">
              Browse All Services <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      {/* Lighter Brown BG (#1a0b0b) */}
      <section id="about" className="py-24 bg-[#1a0b0b]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <FadeIn className="lg:w-1/2">
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8 font-heading">
                Molding Style. <br />
                Shaping <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">Character.</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8 max-w-md">
                Since 2010, BLSSD Barbershop has been the go-to destination for timeless grooming. Rooted in tradition and driven by innovation, our expert barbers bring precision and passion to every service.
              </p>
              <button className="border border-white/20 hover:bg-white hover:text-black text-white px-8 py-3 text-sm font-bold uppercase tracking-widest transition-all">
                About Us &rarr;
              </button>
            </FadeIn>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative h-[500px] w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1a0b0b] via-transparent to-transparent z-10" />
              <div className="w-full h-full bg-[#1a0b0b] rounded-sm overflow-hidden relative grayscale">
                 <img 
                   src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
                   alt="Barber working" 
                   className="w-full h-full object-cover opacity-80"
                 />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CLIENTS / FRIENDS SECTION --- */}
      {/* Deep Brown BG (#120505) */}
      <section className="py-24 bg-[#120505] overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col lg:flex-row items-center justify-between gap-16"
          >
            {/* Text Content */}
            <div className="lg:w-1/2 z-10">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter font-heading">
                We Start with <br />
                Clients. <br />
                End Up with <br />
                <span className="text-gray-500">Friends.</span>
              </h2>
            </div>

            {/* Image Content */}
            <div className="lg:w-1/2 relative flex justify-end">
              <div className="relative w-full max-w-md">
                  {/* Red accent line */}
                  <div className="absolute top-1/4 -right-6 w-[2px] h-1/2 bg-red-700/80 hidden lg:block"></div>
                  
                  {/* Image */}
                  <div className="relative rounded-sm overflow-hidden h-[600px] w-full">
                    <div className="absolute inset-0 bg-[#120505]/20 z-10"></div>
                    <img 
                      src="https://framerusercontent.com/images/NxOpkPlXmo8bk5W56dc4h4T6c.jpg?scale-down-to=1024" 
                      alt="Man enjoying a drink" 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- BE AN ICON SECTION --- */}
      {/* Lighter Brown BG (#1a0b0b) */}
      <section className="py-24 bg-[#1a0b0b] text-white">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Title */}
        <div className="flex justify-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-heading"
          >
            Be an Icon
          </motion.h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-auto md:h-[600px] mb-12">
          
          {/* Column 1: Stacked Images (Left Side) */}
          <div className="md:col-span-1 flex flex-col gap-4 h-full">
            {/* Top Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative h-1/2 overflow-hidden group"
              style={{ clipPath: "polygon(0 20%, 20% 0, 100% 0, 100% 100%, 0 100%)" }} 
            >
              <div className="absolute inset-0 bg-[#1a0b0b]/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <img 
                src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop" 
                alt="Barber styling hair" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>

            {/* Bottom Image */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.6, delay: 0.1 }}
               viewport={{ once: true }}
               className="relative h-1/2 overflow-hidden group"
               style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)" }} 
            >
              <div className="absolute inset-0 bg-[#1a0b0b]/20 group-hover:bg-transparent transition-all duration-500 z-10" />
              <img 
                src="https://framerusercontent.com/images/lh61MkFEnG13s0kkVrM6qETSdg.webp?scale-down-to=1024&width=1920&height=1280" 
                alt="Detailed haircut" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          </div>

          {/* Column 2: Single Large Image (Middle) */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             viewport={{ once: true }}
             className="md:col-span-2 relative h-[300px] md:h-full overflow-hidden group"
          >
             <div className="absolute inset-0 bg-[#1a0b0b]/20 group-hover:bg-transparent transition-all duration-500 z-10" />
             <img 
               src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070&auto=format&fit=crop" 
               alt="Barber steaming towel treatment" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
          </motion.div>

          {/* Column 3: Single Tall Image (Right Side) */}
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 0.3 }}
             viewport={{ once: true }}
             className="md:col-span-1 relative h-[300px] md:h-full overflow-hidden group"
          >
             <div className="absolute inset-0 bg-[#1a0b0b]/20 group-hover:bg-transparent transition-all duration-500 z-10" />
             <img 
               src="https://framerusercontent.com/images/iuZhJs4k3gxlTz6nhpqAMHI.jpg?scale-down-to=2048&width=2400&height=3600" 
               alt="Vintage barbershop view" 
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             />
          </motion.div>

        </div>

        {/* View Gallery Button */}
        <div className="flex justify-center">
           <button className="border border-white/30 hover:bg-white hover:text-black hover:border-white text-white px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2">
             View Gallery <ArrowRight className="w-4 h-4" />
           </button>
        </div>

      </div>
    </section>


      {/* --- FOOTER --- */}
      {/* Darkest Brown BG (#0e0404) */}
      <footer className="bg-[#0e0404] py-12 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
           <p>&copy; {new Date().getFullYear()} BLSSD Barbershop. All rights reserved.</p>
           <div className="flex gap-6 mt-4 md:mt-0">
             <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
             <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
           </div>
        </div>
      </footer>

    </main>
  );
}