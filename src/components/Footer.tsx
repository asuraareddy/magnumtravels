"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 dark:bg-black dark:text-gray-400 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          
          {/* Company Brief & Socials */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-1">
              <span className="font-extrabold text-2xl tracking-wider text-white">
                MAGNUM
              </span>
              <span className="font-semibold text-lg text-accent">
                TOURISM
              </span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your premier, trusted luxury travel agent in Dubai. Offering swift global visa processing, exclusive flight and hotel bookings, and tailored international holiday packages.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-accent transition-colors" aria-label="Linkedin">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Useful Links & Services */}
          <div>
            <h3 className="text-white font-bold text-md tracking-wider uppercase mb-5 border-l-2 border-accent pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-accent transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-accent transition-colors">All Services</Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-accent transition-colors">Destinations</Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-accent transition-colors">Special Offers</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">Travel Blog</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-md tracking-wider uppercase mb-5 border-l-2 border-accent pl-3">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  RAG BIZ HQ, 1st Floor, Office No.13, Opp. Marriott Marquis, Business Bay, Dubai, UAE
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+971502959606" className="hover:text-white transition-colors">+971 502959606</a>
                  <a href="tel:+971503489606" className="hover:text-white transition-colors">+971 503489606</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <a href="mailto:info@magnumtourism.com" className="hover:text-white transition-colors">info@magnumtourism.com</a>
                  <a href="mailto:bookings@magnumtourism.com" className="hover:text-white transition-colors">bookings@magnumtourism.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Map & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-md tracking-wider uppercase mb-5 border-l-2 border-accent pl-3">
              Newsletter
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe to receive weekly luxury holiday deals and visa guideline updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-gray-800 text-white placeholder-gray-505 px-4 py-2 text-sm rounded-l-md focus:outline-none focus:ring-1 focus:ring-accent border border-gray-700 w-full"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white px-4 rounded-r-md transition-colors"
                aria-label="Subscribe"
              >
                <Send size={16} />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-green-400 transition-opacity">
                Thank you for subscribing! Check your inbox soon.
              </p>
            )}
          </div>

        </div>

        {/* Embedded Google Maps in full width footer row */}
        <div className="w-full h-64 rounded-xl overflow-hidden shadow-inner border border-gray-800 mb-10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1471372863953!2d55.2678643!3d25.1983057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69ce87372d63%3A0xe54d6faeb6f0923f!2sBusiness+Bay%2C+Dubai+-+United+Arab+Emirates!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Magnum Travel Office Location"
          ></iframe>
        </div>

        {/* Bottom footer bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {currentYear} Magnum Travel and Tourism. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
