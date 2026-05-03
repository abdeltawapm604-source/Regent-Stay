"use client";

import { motion, Variants } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const destinations = [
  {
    id: 1,
    name: "Maldives",
    properties: "42 Exclusive Resorts",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=2065&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    name: "Paris",
    properties: "86 Luxury Hotels",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
    className: "md:col-span-2 md:row-span-1",
  },
  {
    id: 3,
    name: "Dubai",
    properties: "124 Premium Stays",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    name: "Cappadocia",
    properties: "18 Boutique Caves",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?q=80&w=2070&auto=format&fit=crop",
    className: "md:col-span-1 md:row-span-1",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 20,
    },
  },
};

export default function FeaturedDestinations() {
  return (
    <section className="relative w-full bg-[#faf9f7] py-16 md:py-20 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-300 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-16 gap-6 md:gap-0">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-8 h-px bg-black/60"></div>
              <span className="text-black/60 text-[10px] font-bold uppercase tracking-[0.25em]">
                Curated Collection
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-4xl md:text-5xl text-[#111] leading-[1.15] tracking-tight"
              style={{ fontFamily: "'Playfair Display', Didot, serif" }}
            >
              Discover Our <br />
              <span className="italic text-gray-400 font-light">Signature</span> Destinations
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link 
              href="/destinations" 
              className="group flex items-center gap-3 text-xs font-bold text-black uppercase tracking-[0.15em] hover:text-gray-500 transition-colors"
            >
              Explore All
              <div className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-300">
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
          className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-125"
        >
          {destinations.map((dest) => (
            <motion.div
              key={dest.id}
              variants={cardVariants}
              className={`relative overflow-hidden group cursor-pointer rounded-2xl h-70 md:h-auto ${dest.className}`}
            >
              <div className="absolute inset-0 w-full h-full overflow-hidden rounded-2xl">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-700" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex justify-between items-end">
                <div className="relative z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <div className="flex items-center gap-1.5 mb-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100">
                    <MapPin size={12} className="text-white/80" />
                    <span className="text-white/80 text-[9px] uppercase tracking-widest font-bold">Featured</span>
                  </div>
                  <h3 
                    className="text-2xl md:text-3xl text-white mb-1"
                    style={{ fontFamily: "'Playfair Display', Didot, serif" }}
                  >
                    {dest.name}
                  </h3>
                  <p className="text-white/60 text-xs tracking-wider">
                    {dest.properties}
                  </p>
                </div>
                
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-150">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}