"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Phone, MessageSquare } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface HeaderProps {
  onOpenBookingModal?: () => void;
}

export default function Header({ onOpenBookingModal }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/services" },
    { name: "Destinations", href: "/destinations" },
    { name: "Offers", href: "/offers" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/#faq" },
    { name: "Contact", href: "/contact" },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const isAdminPage = pathname.startsWith("/admin");

  if (isAdminPage) return null; // Render custom header in admin panel

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-1">
            <span className="font-extrabold text-2xl tracking-wider text-primary dark:text-white">
              MAGNUM
            </span>
            <span className="font-semibold text-lg text-accent">
              TOURISM
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-primary dark:hover:text-accent ${
                    scrolled
                      ? isActive
                        ? "text-primary dark:text-accent font-semibold"
                        : "text-gray-700 dark:text-gray-300"
                      : isActive
                      ? "text-primary dark:text-accent font-semibold"
                      : "text-white drop-shadow-md"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions Section */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-200 ${
                scrolled
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  : "bg-black/30 text-white hover:bg-black/40"
              }`}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Direct WhatsApp Call */}
            <a
              href="https://wa.me/971502959606"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:text-green-600 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageSquare size={20} className="fill-green-500 text-green-500" />
            </a>

            {/* Quick Visa Link */}
            <Link
              href="/services/uae-visa"
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 ${
                scrolled
                  ? "border-primary text-primary hover:bg-primary hover:text-white dark:border-accent dark:text-accent dark:hover:bg-accent dark:hover:text-black"
                  : "border-white text-white hover:bg-white hover:text-primary"
              }`}
            >
              Apply Visa
            </Link>

            {/* CTA Book Now Button */}
            <button
              onClick={onOpenBookingModal}
              className="bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md transition-all duration-200 hover-lift pulse-gold"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Hamburg/Control buttons */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full ${
                scrolled ? "bg-gray-100 dark:bg-gray-850 text-gray-700 dark:text-gray-300" : "bg-black/20 text-white"
              }`}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md ${
                scrolled ? "text-gray-700 dark:text-gray-300" : "text-white"
              }`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-background/95 dark:bg-background/98 z-40 backdrop-blur-md transition-all duration-300 flex flex-col h-[calc(100vh-60px)]">
          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`text-lg font-medium py-2 border-b border-gray-100 dark:border-gray-800 ${
                      isActive
                        ? "text-primary dark:text-accent font-semibold"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-6 space-y-4">
              <a
                href="tel:+971502959606"
                className="flex items-center justify-center space-x-2 w-full py-3 bg-secondary hover:bg-secondary-hover text-white rounded-lg font-semibold text-center"
              >
                <Phone size={18} />
                <span>Call +971 502959606</span>
              </a>

              <a
                href="https://wa.me/971502959606"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold text-center"
              >
                <MessageSquare size={18} />
                <span>WhatsApp Instant Support</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenBookingModal) onOpenBookingModal();
                }}
                className="w-full py-3 bg-primary hover:bg-primary-hover text-white rounded-lg font-semibold text-center shadow-lg"
              >
                Book Holiday / Visa Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
