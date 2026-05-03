"use client";

import { useSearchParams } from "next/navigation";
import { MapPin, CalendarDays, Users, ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Suspense } from "react";

function SearchContent() {
  const searchParams = useSearchParams();

  const country = searchParams.get("country");
  const city = searchParams.get("city");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const adults = searchParams.get("adults");
  const children = searchParams.get("children");

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="bg-[#111] w-full pt-32 pb-12 px-6 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors text-sm font-medium tracking-wide"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl text-white tracking-tight mb-10"
            style={{ fontFamily: "'Playfair Display', Didot, serif" }}
          >
            Available Properties
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row gap-8 md:gap-16 shadow-2xl"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <span className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  Destination
                </span>
                <span className="text-white font-medium text-lg tracking-wide">
                  {city && country ? `${city}, ${country}` : "Anywhere"}
                </span>
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-white/10 self-center"></div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <CalendarDays className="text-white" size={24} />
              </div>
              <div>
                <span className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  Selected Dates
                </span>
                <span className="text-white font-medium text-lg tracking-wide">
                  {startDate && endDate ? `${startDate} — ${endDate}` : "Flexible Dates"}
                </span>
              </div>
            </div>

            <div className="hidden md:block w-px h-12 bg-white/10 self-center"></div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Users className="text-white" size={24} />
              </div>
              <div>
                <span className="text-white/50 text-[10px] font-bold uppercase tracking-[0.2em] block mb-1.5">
                  Guests
                </span>
                <span className="text-white font-medium text-lg tracking-wide">
                  {adults ? `${adults} Adults` : "2 Adults"}
                  {children && children !== "0" ? `, ${children} Children` : ""}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-24">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-3xl border border-gray-100 shadow-sm"
        >
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <Search className="text-gray-300" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-[#111] mb-4 font-serif">
            Curating your search results...
          </h2>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed">
            The data from your search is correctly passing to this page. You can now use these parameters to fetch matching hotels from your database.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function SearchResults() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#faf9f7] flex items-center justify-center text-black">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}