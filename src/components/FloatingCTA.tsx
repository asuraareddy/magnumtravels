"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, Phone, ArrowUp } from "lucide-react";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* Call Now Button */}
      <a
        href="tel:+971502959606"
        className="bg-secondary text-white p-3.5 rounded-full shadow-lg hover:bg-secondary-hover transition-all duration-300 hover-lift flex items-center justify-center"
        title="Call Support Now"
      >
        <Phone size={22} className="animate-pulse" />
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/971502959606?text=Hi%2C%20I%20am%2520interested%2520in%252520booking%2520a%2520service%2520with%2520Magnum%2520Tourism."
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full shadow-lg transition-all duration-300 hover-lift flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={22} className="fill-white" />
      </a>

      {/* Back To Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="bg-primary hover:bg-primary-hover text-white p-3 rounded-full shadow-lg transition-all duration-300 hover-lift flex items-center justify-center border border-accent/25"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
