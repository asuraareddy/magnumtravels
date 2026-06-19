"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MessageSquare, Compass, Clipboard } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import { Banner } from "@/lib/db-adapter";

interface HeroSliderProps {
  banners: Banner[];
  onOpenBookingModal?: () => void;
}

export default function HeroSlider({ banners, onOpenBookingModal }: HeroSliderProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % banners.length);
    }, 6000); // Change banner every 6s

    return () => clearInterval(interval);
  }, [banners]);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % banners.length);
  };

  if (!banners || banners.length === 0) {
    return (
      <div className="h-[90vh] bg-gray-950 flex items-center justify-center text-white">
        <div className="animate-pulse">Loading Premium Travel Banners...</div>
      </div>
    );
  }

  const currentBanner = banners[currentIdx];

  return (
    <div className="relative w-full min-h-screen lg:h-screen flex items-center justify-center overflow-hidden bg-gray-950 pt-20 lg:pt-0">
      {/* Background Images with Cross-fade transition */}
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIdx ? "opacity-40" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${banner.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      {/* Luxury Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/50" />

      {/* Main Content Layout */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 py-10 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 text-white space-y-6">
            <span className="inline-block bg-accent/25 border border-accent/40 text-accent text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              DUBAI LUXURY TRAVEL AGENCY
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight drop-shadow-lg">
              {currentBanner?.title || "Your Trusted Travel Partner in Dubai"}
            </h1>
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed drop-shadow-md max-w-xl">
              {currentBanner?.subtitle || "International Visa Services, Flight Bookings, Hotel Reservations & Customized Tour Packages."}
            </p>

            {/* CTA button list */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/services/uae-visa"
                className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-lg flex items-center space-x-2 transition-all duration-200 hover-lift"
              >
                <Clipboard size={16} />
                <span>Apply UAE Visa</span>
              </Link>
              <button
                onClick={onOpenBookingModal}
                className="bg-accent hover:bg-accent-hover text-black text-sm font-semibold px-6 py-3.5 rounded-lg shadow-lg flex items-center space-x-2 transition-all duration-200 hover-lift"
              >
                <Compass size={16} />
                <span>Book Holidays</span>
              </button>
              <a
                href="https://wa.me/971502959606"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-lg flex items-center space-x-2 transition-all duration-200 hover-lift"
              >
                <MessageSquare size={16} />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero enquiry form (compact mode) */}
          <div className="lg:col-span-5 w-full">
            <EnquiryForm layout="compact" defaultService="Holiday Packages" />
          </div>
        </div>
      </div>

      {/* Slider Nav Buttons */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors cursor-pointer hidden md:block z-20"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white transition-colors cursor-pointer hidden md:block z-20"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}

      {/* Indicator dots */}
      {banners.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIdx(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIdx ? "w-8 bg-accent" : "w-2.5 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
