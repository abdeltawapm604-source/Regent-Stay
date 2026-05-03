"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Experience() {
  return (
    <section className="relative w-full bg-white py-24 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-300 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          <div className="max-w-xl pr-0 lg:pr-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px bg-black/60"></div>
              <span className="text-black/60 text-[10px] font-bold uppercase tracking-[0.25em]">
                The Regent Lifestyle
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-4xl md:text-5xl lg:text-6xl text-[#111] leading-[1.15] tracking-tight mb-8"
              style={{ fontFamily: "'Playfair Display', Didot, serif" }}
            >
              More Than a Stay. <br />
              A <span className="italic text-gray-400 font-light">Masterpiece</span> of Living.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-gray-600 text-sm md:text-base font-light leading-relaxed tracking-wide mb-10 max-w-md"
            >
              Immerse yourself in a world where every detail is curated for your absolute comfort. From Michelin-starred dining to holistic wellness sanctuaries, experience the epitome of quiet luxury.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link 
                href="/experiences" 
                className="group inline-flex items-center gap-4 text-xs font-bold text-black uppercase tracking-[0.15em] hover:text-gray-500 transition-colors"
              >
                Explore Experiences
                <div className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center group-hover:border-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                  <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform duration-300" />
                </div>
              </Link>
            </motion.div>
          </div>

          <div className="relative h-[600px] md:h-[700px] w-full">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute top-0 left-0 w-[65%] h-[60%] rounded-2xl overflow-hidden z-10"
            >
              <Image
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop"
                alt="Luxury Spa"
                fill
                unoptimized
                className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute bottom-10 right-0 w-[55%] h-[50%] rounded-2xl overflow-hidden z-20 shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop"
                alt="Fine Dining"
                fill
                unoptimized
                className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute top-[45%] left-[20%] w-[35%] h-[35%] rounded-2xl overflow-hidden z-30 shadow-xl border-4 border-white"
            >
              <Image
                src="https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?q=80&w=2032&auto=format&fit=crop"
                alt="Luxury Details"
                fill
                unoptimized
                className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}