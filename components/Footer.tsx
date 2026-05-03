"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const links = {
  explore: [
    { name: "Our Hotels", href: "/hotels" },
    { name: "Exclusive Suites", href: "/suites" },
    { name: "Destinations", href: "/destinations" },
    { name: "Experiences", href: "/experiences" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press & Media", href: "/press" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#111] w-full pt-20 pb-10 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row justify-between items-start gap-16 lg:gap-8 mb-20"
        >
          <div className="max-w-md">
            <h2 
              className="text-3xl text-white mb-6"
              style={{ fontFamily: "'Playfair Display', Didot, serif" }}
            >
              Regent Stay
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Experience the pinnacle of luxury and comfort. Discover our curated collection of extraordinary hotels and exclusive sanctuaries around the globe.
            </p>
            <div className="flex items-center gap-4 text-white/60">
              <Link href="#" className="hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-20 w-full lg:w-auto">
            <div>
              <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Explore</h3>
              <ul className="flex flex-col gap-4">
                {links.explore.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Company</h3>
              <ul className="flex flex-col gap-4">
                {links.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">Newsletter</h3>
              <p className="text-white/60 text-sm mb-4">Subscribe for exclusive offers and news.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-5 pr-12 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10"
        >
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Regent Stay. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {links.legal.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="text-white/40 hover:text-white/80 text-xs transition-colors">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </footer>
  );
}