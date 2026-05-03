"use client";

import { motion, Variants } from "framer-motion";
import { ArrowUpRight, Maximize, BedDouble, Bath } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const suites = [
  {
    id: 1,
    name: "Royal Ocean Pavilion",
    location: "Maldives",
    price: "$2,500",
    size: "320 sqm",
    beds: "2 King",
    baths: "2.5",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "The Grand Penthouse",
    location: "Paris",
    price: "$3,200",
    size: "180 sqm",
    beds: "1 King",
    baths: "2",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Desert Oasis Villa",
    location: "Dubai",
    price: "$1,800",
    size: "450 sqm",
    beds: "3 King",
    baths: "3.5",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 20,
    },
  },
};

export default function ExclusiveSuites() {
  return (
    <section className="relative w-full bg-[#111] py-24 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-300 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 gap-8 md:gap-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-white/60"></div>
              <span className="text-white/60 text-[10px] font-bold uppercase tracking-[0.25em]">
                Private Sanctuaries
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-6xl text-white leading-[1.15] tracking-tight"
              style={{ fontFamily: "'Playfair Display', Didot, serif" }}
            >
              Exclusive <span className="italic text-white/60 font-light">Suites</span> & Villas
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link 
              href="/suites" 
              className="group flex items-center gap-3 text-xs font-bold text-white uppercase tracking-[0.15em] hover:text-white/70 transition-colors"
            >
              View All Accommodations
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </Link>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {suites.map((suite) => (
            <motion.div
              key={suite.id}
              variants={cardVariants}
              className="group relative h-[500px] md:h-[600px] w-full rounded-[2rem] overflow-hidden cursor-pointer"
            >
              <Image
                src={suite.image}
                alt={suite.name}
                fill
                unoptimized
                className="object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700"></div>

              <div className="absolute top-6 right-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 z-20 translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <span className="text-white text-sm font-semibold tracking-wide">{suite.price} <span className="text-white/60 text-xs font-normal">/ night</span></span>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end h-full z-10">
                <div className="transform translate-y-16 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
                  <span className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 block">
                    {suite.location}
                  </span>
                  
                  <h3 
                    className="text-3xl text-white mb-6 leading-tight"
                    style={{ fontFamily: "'Playfair Display', Didot, serif" }}
                  >
                    {suite.name}
                  </h3>

                  <div className="flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 mb-8 border-t border-white/10 pt-6">
                    <div className="flex items-center gap-2">
                      <Maximize size={16} className="text-white/60" />
                      <span className="text-white/80 text-xs tracking-wider">{suite.size}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <BedDouble size={16} className="text-white/60" />
                      <span className="text-white/80 text-xs tracking-wider">{suite.beds}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath size={16} className="text-white/60" />
                      <span className="text-white/80 text-xs tracking-wider">{suite.baths}</span>
                    </div>
                  </div>

                  <button className="w-full py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.2em] rounded-xl opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-300 hover:bg-gray-200">
                    Reserve Suite
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}