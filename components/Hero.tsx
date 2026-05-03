"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Users, MapPin, Search, Menu, Hotel, LogIn, Plus, Minus, Star, Globe, ArrowRight, User } from "lucide-react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const searchData = [
  { id: 1, name: "The Bosphorus Palace", location: "Istanbul", country: "Türkiye", type: "Hotel", image: "/royal.jpg", price: "$850", rating: 4.9 },
  { id: 2, name: "Le Grand Rêve", location: "Paris", country: "France", type: "Hotel", image: "/paris.jpg", price: "$1,200", rating: 5.0 },
  { id: 3, name: "Azure Lagoon Resort", location: "Malé", country: "Maldives", type: "Hotel", image: "/maldives.jpg", price: "$2,100", rating: 4.8 },
  { id: 4, name: "Mirage Desert Pavilion", location: "Dubai", country: "UAE", type: "Hotel", image: "/dubai.jpg", price: "$1,450", rating: 4.9 },
  { id: 5, name: "Neon Skyline Hotel", location: "Tokyo", country: "Japan", type: "Hotel", image: "/tokyo.jpg", price: "$950", rating: 4.7 },
  { id: 6, name: "Caldera Cliff Villa", location: "Santorini", country: "Greece", type: "Hotel", image: "/santorini.jpg", price: "$1,800", rating: 4.9 },
  { id: 7, name: "Roxi", location: "Giza", country: "Egypt", type: "Hotel", image: "/roxi.jpg", price: "$800", rating: 4.9 },
  { id: 8, name: "Istanbul", location: "Türkiye", country: "Türkiye", type: "City" },
  { id: 9, name: "Dubai", location: "UAE", country: "UAE", type: "City" },
  { id: 10, name: "Paris", location: "France", country: "France", type: "City" },
  { id: 11, name: "Türkiye", location: "Europe/Asia", country: "Türkiye", type: "Country" },
  { id: 12, name: "Egypt", location: "Africa", country: "Egypt", type: "Country" },
  { id: 13, name: "Maldives", location: "Asia", country: "Maldives", type: "Country" }
];

const languages = [
  { code: "EN", name: "English" },
  { code: "FR", name: "Français" },
  { code: "TR", name: "Türkçe" },
  { code: "AR", name: "العربية" }
];

export default function Hero() {
  const { t, isRTL, setLang, currentLang } = useLanguage();
  const [activePopup, setActivePopup] = useState<"location" | "date" | "guests" | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [dateRange, setDateRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(new Date().setDate(new Date().getDate() + 3)),
      key: "selection",
    },
  ]);

  const [guests, setGuests] = useState({ adults: 2, children: 0 });

  useEffect(() => {
    const checkLoginStatus = () => {
      setIsLoggedIn(window.localStorage.getItem("isLoggedIn") === "true");
    };
    checkLoginStatus();
    
    function handleClickOutside(event: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setActivePopup(null);
      }
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const updateGuests = (type: "adults" | "children", operation: "add" | "sub") => {
    setGuests(prev => {
      const current = prev[type];
      if (operation === "sub" && current === (type === "adults" ? 1 : 0)) return prev;
      return { ...prev, [type]: operation === "add" ? current + 1 : current - 1 };
    });
  };

  const filteredLocations = searchData.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = () => {
    if (searchQuery.trim() !== "" && selectedDestination === "") {
      setSelectedDestination(searchQuery);
    }
    setActivePopup(null);
    setShowResults(true);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const displayResults = searchData.filter(item => 
    item.type === "Hotel" && 
    (selectedDestination === "" || 
     item.name.toLowerCase().includes(selectedDestination.toLowerCase()) || 
     item.location.toLowerCase().includes(selectedDestination.toLowerCase()) || 
     item.country.toLowerCase().includes(selectedDestination.toLowerCase()))
  );

  return (
    <div className="w-full" dir={isRTL ? "rtl" : "ltr"}>
      <section className="relative h-screen w-full flex flex-col justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <Image
            src="/header.jpg"
            alt="Regent Stay Resort"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-transparent z-10" />
        </div>

        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-0 left-0 w-full px-6 md:px-16 py-6 z-40 flex justify-between items-center"
        >
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-md border border-white/20">
              <Hotel className="text-white" size={20} />
            </div>
            <span className="text-white font-serif text-xl md:text-2xl tracking-wide">Regent Stay</span>
          </div>

          <div className="hidden lg:flex items-center gap-8 text-white/90 text-sm font-medium tracking-wide">
            <Link href="/" className="hover:text-white transition">{t.home}</Link>
            <Link href="/hotels" className="hover:text-white transition">{t.hotels}</Link>
            <Link href="/experiences" className="hover:text-white transition">{t.experiences}</Link>
            <Link href="/about" className="hover:text-white transition">{t.about}</Link>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <div className="relative" ref={langRef}>
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 text-white/90 text-[13px] font-medium tracking-wide border border-white/30 px-4 py-2.5 rounded-full hover:bg-white/10 transition"
              >
                <Globe size={16} />
                {currentLang}
              </button>

              <AnimatePresence>
                {isLangOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute top-full mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 flex flex-col ${isRTL ? "left-0" : "right-0"}`}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLang(lang.code as "EN" | "FR" | "TR" | "AR");
                          setIsLangOpen(false);
                        }}
                        className={`text-left px-4 py-2.5 text-sm transition-colors ${currentLang === lang.code ? 'bg-gray-100 font-bold text-black' : 'text-gray-600 hover:bg-gray-50 hover:text-black'} ${isRTL ? "text-right" : "text-left"}`}
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {isLoggedIn ? (
              <button 
                onClick={() => {
                  localStorage.removeItem("isLoggedIn");
                  setIsLoggedIn(false);
                }}
                className="flex items-center gap-2 text-white hover:text-white/80 transition bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm cursor-pointer"
              >
                <User size={18} />
                <span className="text-[13px] font-semibold tracking-wide">
                  {isRTL ? "حسابي" : currentLang === "FR" ? "Mon Compte" : currentLang === "TR" ? "Hesabım" : "My Account"}
                </span>
              </button>
            ) : (
              <Link href="/login" className="flex items-center gap-2 text-white hover:text-white/80 transition bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-sm">
                 <LogIn size={18} />
                 <span className="text-[13px] font-semibold tracking-wide">{t.login}</span>
              </Link>
            )}
          </div>

          <div className="lg:hidden text-white cursor-pointer">
            <Menu size={28} />
          </div>
        </motion.nav>

        <div className="relative z-20 px-6 md:px-16 lg:px-24 w-full max-w-350 mx-auto mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] px-5 py-2 rounded-full">
              {t.badge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 drop-shadow-2xl max-w-3xl"
            style={{ fontFamily: "'Playfair Display', Didot, serif" }}
          >
            {t.title1} <span className="italic text-white/90 block mt-2">{t.title2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-sm md:text-base font-light tracking-wide text-white/80 max-w-lg leading-relaxed"
          >
            {t.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            ref={popupRef}
            className="relative mt-10 md:mt-12 bg-white rounded-2xl md:rounded-4xl p-2 md:p-3 flex flex-col md:flex-row items-center shadow-2xl w-full max-w-5xl gap-2 md:gap-0"
          >
            <div 
              onClick={() => setActivePopup("location")}
              className={`flex-1 w-full flex items-center gap-3 px-4 py-3 md:border-x-0 border-gray-100 cursor-pointer transition rounded-xl md:rounded-none ${isRTL ? "md:rounded-r-2xl md:border-l" : "md:rounded-l-2xl md:border-r"} ${activePopup === "location" ? "bg-gray-50" : "hover:bg-gray-50"}`}
            >
              <MapPin className="text-gray-400 shrink-0" size={24} />
              <div className="flex flex-col w-full overflow-hidden">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap mb-1">{t.dest}</span>
                <span className="text-sm font-bold text-black truncate">
                  {selectedDestination || t.destPlaceholder}
                </span>
              </div>
            </div>

            <div 
              onClick={() => setActivePopup("date")}
              className={`flex-2 w-full flex items-center cursor-pointer transition ${activePopup === "date" ? "bg-gray-50" : "hover:bg-gray-50"}`}
            >
              <div className={`flex-1 flex items-center gap-3 px-4 py-3 border-gray-100 ${isRTL ? "md:border-l" : "md:border-r"}`}>
                <CalendarDays className="text-gray-400 shrink-0" size={24} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap mb-1">{t.checkIn}</span>
                  <span className="text-sm font-bold text-black whitespace-nowrap">{format(dateRange[0].startDate, "dd MMM yyyy")}</span>
                </div>
              </div>
              <div className={`flex-1 flex items-center gap-3 px-4 py-3 border-gray-100 ${isRTL ? "md:border-l" : "md:border-r"}`}>
                <CalendarDays className="text-gray-400 shrink-0" size={24} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap mb-1">{t.checkOut}</span>
                  <span className="text-sm font-bold text-black whitespace-nowrap">{format(dateRange[0].endDate, "dd MMM yyyy")}</span>
                </div>
              </div>
            </div>

            <div 
              onClick={() => setActivePopup("guests")}
              className={`flex-1 w-full flex items-center gap-3 px-4 py-3 cursor-pointer transition rounded-xl md:rounded-none ${activePopup === "guests" ? "bg-gray-50" : "hover:bg-gray-50"}`}
            >
              <Users className="text-gray-400 shrink-0" size={24} />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap mb-1">{t.guests}</span>
                <span className="text-sm font-bold text-black whitespace-nowrap">{guests.adults} {t.adults}{guests.children > 0 ? `, ${guests.children} ${t.children}` : ""}</span>
              </div>
            </div>

            <div className="w-full md:w-auto px-2 pb-2 md:pb-0 z-10">
              <button 
                type="button"
                onClick={handleSearch}
                className="w-full md:w-auto bg-[#0a0a0a] text-white flex items-center justify-center gap-2 px-8 py-4 rounded-xl md:rounded-2xl font-semibold text-[13px] tracking-wide hover:bg-gray-800 transition shadow-lg shrink-0 cursor-pointer"
              >
                <Search size={18} /> {t.searchBtn}
              </button>
            </div>

            <AnimatePresence>
              {activePopup && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className={`absolute bottom-[110%] bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 text-black p-4 ${isRTL ? "right-0" : "left-0"}`}
                >
                  {activePopup === "location" && (
                    <div className="w-80 flex flex-col">
                      <div className="flex items-center gap-3 pb-3 border-b border-gray-100 mb-2">
                        <Search size={18} className="text-gray-400 shrink-0" />
                        <input 
                          type="text" 
                          placeholder={t.searchPlaceholder} 
                          className="w-full outline-none text-sm font-medium placeholder:text-gray-400 placeholder:font-normal bg-transparent"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSearch();
                          }}
                          autoFocus
                        />
                      </div>
                      <div className="max-h-64 overflow-y-auto pr-1 flex flex-col gap-1">
                        {filteredLocations.length > 0 ? (
                          filteredLocations.map((item) => (
                            <div 
                              key={item.id}
                              onClick={() => {
                                setSelectedDestination(item.name);
                                setActivePopup(null);
                                setSearchQuery("");
                              }}
                              className="flex flex-col px-3 py-2.5 hover:bg-gray-50 rounded-xl cursor-pointer transition"
                            >
                              <div className="flex items-center justify-between mb-0.5">
                                <span className="text-sm font-bold">{item.name}</span>
                                <span className="text-[10px] font-bold px-2 py-0.5 bg-gray-100 rounded-md text-gray-500 uppercase tracking-wider">{item.type}</span>
                              </div>
                              <span className="text-xs text-gray-400">{item.location}, {item.country}</span>
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-6 text-gray-400 text-sm">{t.noResults}</div>
                        )}
                      </div>
                    </div>
                  )}

                  {activePopup === "date" && (
                    <div className="w-auto">
                      <DateRange
                        editableDateInputs={true}
                        onChange={(item) => setDateRange([item.selection as { startDate: Date; endDate: Date; key: string }])}
                        moveRangeOnFirstSelection={false}
                        ranges={dateRange}
                        minDate={new Date()}
                        rangeColors={["#0a0a0a"]}
                        direction="horizontal"
                        className="rounded-xl font-sans"
                      />
                    </div>
                  )}

                  {activePopup === "guests" && (
                    <div className="w-70 flex flex-col gap-4 p-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold">{t.adults}</h4>
                          <p className="text-xs text-gray-500">{t.adultsDesc}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateGuests("adults", "sub")} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-black transition">
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-bold w-4 text-center">{guests.adults}</span>
                          <button onClick={() => updateGuests("adults", "add")} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-black transition">
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="h-px w-full bg-gray-100"></div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-bold">{t.children}</h4>
                          <p className="text-xs text-gray-500">{t.childrenDesc}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateGuests("children", "sub")} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-black transition">
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-bold w-4 text-center">{guests.children}</span>
                          <button onClick={() => updateGuests("children", "add")} className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:border-black transition">
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className={`absolute bottom-8 hidden md:flex gap-3 z-30 ${isRTL ? "left-8 md:left-16" : "right-8 md:right-16"}`}
        >
          <div className="w-12 h-0.5 bg-white"></div>
          <div className="w-12 h-0.5 bg-white/30 hover:bg-white/60 transition cursor-pointer"></div>
          <div className="w-12 h-0.5 bg-white/30 hover:bg-white/60 transition cursor-pointer"></div>
        </motion.div>
      </section>

      {showResults && (
        <section ref={resultsRef} className="w-full bg-[#faf9f7] py-24 px-6 md:px-12 lg:px-16 min-h-screen">
          <div className="max-w-350 mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl text-[#111] leading-tight mb-4" style={{ fontFamily: "'Playfair Display', Didot, serif" }}>
                {t.resultsFor} <span className="italic text-gray-400">{selectedDestination || t.allDestinations}</span>
              </h2>
              <p className="text-gray-500 text-sm tracking-wide">
                {t.showing} {displayResults.length} {t.propertiesFor} {guests.adults} {t.adults}, {guests.children} {t.children} {t.from} {format(dateRange[0].startDate, "MMM dd")} {t.to} {format(dateRange[0].endDate, "MMM dd")}
              </p>
            </div>

            {displayResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayResults.map((hotel) => (
                  <Link href={`/hotels/${hotel.id}`} key={hotel.id} className="group relative h-95 w-full rounded-2xl overflow-hidden cursor-pointer bg-white shadow-sm hover:shadow-xl transition-shadow duration-500 block">
                    <div className="absolute inset-0 h-[60%] w-full overflow-hidden rounded-t-2xl z-0">
                      <Image
                        src={hotel.image!}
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
                            <span className="text-[9px] font-bold uppercase tracking-widest truncate">{hotel.location}, {hotel.country}</span>
                          </div>
                          <h3 className="text-lg text-black leading-tight truncate" style={{ fontFamily: "'Playfair Display', Didot, serif" }}>
                            {hotel.name}
                          </h3>
                        </div>
                        <div className={`shrink-0 ${isRTL ? "pr-2 text-left" : "pl-2 text-right"}`}>
                          <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{t.priceFrom}</span>
                          <span className="text-base font-bold text-black">{hotel.price}</span>
                        </div>
                      </div>
                      <div className="w-full h-px bg-gray-100 my-3"></div>
                      <div className="flex items-center justify-between opacity-80 group-hover:opacity-100 transition-opacity">
                        <span className="text-[10px] font-semibold text-black/60 tracking-wider uppercase">{t.bookNow}</span>
                        <div className={`w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors duration-300 ${isRTL ? "rotate-180" : ""}`}>
                          <ArrowRight size={12} className={`transition-transform duration-300 ${isRTL ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`} />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="w-full py-20 flex flex-col items-center justify-center bg-white rounded-3xl border border-gray-100">
                <Search className="text-gray-300 mb-4" size={48} />
                <h3 className="text-xl font-bold text-[#111] mb-2">{t.noResults}</h3>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}