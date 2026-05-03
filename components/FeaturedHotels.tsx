"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import { MapPin, Star, ArrowRight, Banknote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

const allHotels = [
  { id: 1, name: "The Bosphorus Palace", location: "Istanbul, Türkiye", region: "Europe", price: 850, rating: 4.9, image: "/royal.jpg" },
  { id: 2, name: "Le Grand Rêve", location: "Paris, France", region: "Europe", price: 1200, rating: 5.0, image: "/paris.jpg" },
  { id: 3, name: "Azure Lagoon Resort", location: "Malé, Maldives", region: "Asia", price: 2100, rating: 4.8, image: "/maldives.jpg" },
  { id: 4, name: "Mirage Desert Pavilion", location: "Dubai, UAE", region: "Middle East", price: 1450, rating: 4.9, image: "/dubai.jpg" },
  { id: 5, name: "Neon Skyline Hotel", location: "Tokyo, Japan", region: "Asia", price: 950, rating: 4.7, image: "/tokyo.jpg" },
  { id: 6, name: "Caldera Cliff Villa", location: "Santorini, Greece", region: "Europe", price: 1800, rating: 4.9, image: "/santorini.jpg" },
  { id: 7, name: "Manhattan Crown", location: "New York, USA", region: "Americas", price: 1100, rating: 4.6, image: "/newyork.jpg" },
  { id: 8, name: "Villa Storica", location: "Rome, Italy", region: "Europe", price: 750, rating: 4.8, image: "/rome.jpg" },
  { id: 9, name: "Jungle Haven Retreat", location: "Bali, Indonesia", region: "Asia", price: 600, rating: 4.7, image: "/bali.jpg" },
  { id: 10, name: "Alpine Peak Resort", location: "Zermatt, Switzerland", region: "Europe", price: 1600, rating: 4.9, image: "/zermatt.jpg" },
  { id: 11, name: "Riad Al-Zahra", location: "Marrakech, Morocco", region: "Africa", price: 450, rating: 4.8, image: "/marrakech.jpg" },
  { id: 12, name: "Roxi", location: "Giza, Egypt", region: "Africa", price: 800, rating: 4.9, image: "/roxi.jpg" }
];

const regions = ["All", "Europe", "Asia", "Middle East", "Americas", "Africa"];

const currencies = {
  USD: { rate: 1, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  SAR: { rate: 3.75, symbol: "SAR" },
  AED: { rate: 3.67, symbol: "AED" }
};

type CurrencyCode = keyof typeof currencies;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60, damping: 20 } },
};

export default function FeaturedHotels() {
  const { t, isRTL } = useLanguage();
  const [activeRegion, setActiveRegion] = useState("All");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const currencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (currencyRef.current && !currencyRef.current.contains(event.target as Node)) {
        setIsCurrencyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredHotels = allHotels.filter(
    (hotel) => activeRegion === "All" || hotel.region === activeRegion
  );

  const formatPrice = (price: number) => {
    const converted = Math.round(price * currencies[currency].rate).toLocaleString();
    return isRTL ? `${converted} ${currencies[currency].symbol}` : `${currencies[currency].symbol}${converted}`;
  };

  return (
    <section className="relative w-full bg-[#faf9f7] py-20 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 md:gap-0">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-8 h-px bg-black/60"></div>
              <span className="text-black/60 text-[10px] font-bold uppercase tracking-[0.25em]">
                {t.featuredBadge}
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
              {t.featuredTitle1} <span className="italic text-gray-400 font-light">{t.featuredTitle2}</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-end gap-6"
          >
            <div className="flex flex-wrap justify-end gap-2 items-center">
              <div className="relative z-20" ref={currencyRef}>
                <button
                  onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 bg-white border border-gray-200 text-gray-700 hover:border-black hover:text-black"
                >
                  <Banknote size={14} />
                  {currency}
                </button>

                <AnimatePresence>
                  {isCurrencyOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute top-full mt-2 w-24 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden flex flex-col ${isRTL ? "right-0" : "left-0"}`}
                    >
                      {Object.keys(currencies).map((cur) => (
                        <button
                          key={cur}
                          onClick={() => {
                            setCurrency(cur as CurrencyCode);
                            setIsCurrencyOpen(false);
                          }}
                          className={`text-center px-4 py-2.5 text-xs font-bold transition-colors ${currency === cur ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50 hover:text-black'}`}
                        >
                          {cur}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                    activeRegion === region
                      ? "bg-black text-white"
                      : "bg-white border border-gray-200 text-gray-500 hover:border-black hover:text-black"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            <Link 
              href="/hotels" 
              className="group flex items-center gap-3 text-xs font-bold text-black uppercase tracking-[0.15em] hover:text-gray-600 transition-colors"
            >
              {t.viewAll}
              <div className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                <ArrowRight size={16} className={`transition-transform duration-300 ${isRTL ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
              </div>
            </Link>
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 min-h-[500px]">
          <AnimatePresence mode="popLayout">
            {filteredHotels.map((hotel) => (
              <motion.div
                key={hotel.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 20 }}
                className="group relative h-[380px] w-full rounded-2xl overflow-hidden cursor-pointer bg-white shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                <div className="absolute inset-0 h-[60%] w-full overflow-hidden rounded-t-2xl z-0">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className="object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:scale-110"
                  />
                  <div className={`absolute top-4 px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30 flex items-center gap-1 z-10 ${isRTL ? "right-4" : "left-4"}`}>
                    <Star size={10} className="text-white fill-white" />
                    <span className="text-white text-[11px] font-bold">{hotel.rating}</span>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-[40%] bg-white z-10 p-5 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1 rounded-b-2xl">
                  <div className="flex justify-between items-start gap-2">
                    <div className="overflow-hidden">
                      <div className="flex items-center gap-1 mb-1.5 text-gray-500">
                        <MapPin size={12} className="shrink-0" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.1em] truncate">{hotel.location}</span>
                      </div>
                      <h3 
                        className="text-lg text-black leading-tight truncate"
                        style={{ fontFamily: "'Playfair Display', Didot, serif" }}
                      >
                        {hotel.name}
                      </h3>
                    </div>
                    
                    <div className={`shrink-0 ${isRTL ? "pl-2 text-left" : "pl-2 text-right"}`}>
                      <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{t.priceFrom}</span>
                      <span className="text-base font-bold text-black">{formatPrice(hotel.price)}</span>
                    </div>
                  </div>

                  <div className="w-full h-px bg-gray-100 my-3"></div>

                  <div className="flex items-center justify-between opacity-80 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-semibold text-black/60 tracking-wider uppercase">{t.discover}</span>
                    <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300">
                      <ArrowRight size={12} className={`transition-transform ${isRTL ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}