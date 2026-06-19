"use client";

import React, { useState } from "react";
import { FAQ } from "@/lib/db-adapter";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];

  const filteredFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setOpenId(null);
            }}
            className={`px-4 py-2 text-xs font-bold rounded-full border transition-all duration-200 cursor-pointer ${
              activeCategory === cat
                ? "bg-primary border-primary text-white"
                : "border-border-color bg-card text-gray-600 dark:text-gray-300 hover:border-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-card border border-border-color rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-gray-800 dark:text-gray-100 focus:outline-none"
              >
                <div className="flex items-center space-x-3 pr-4">
                  <HelpCircle size={18} className="text-accent shrink-0" />
                  <span>{faq.question}</span>
                </div>
                <div>
                  {isOpen ? (
                    <ChevronUp size={18} className="text-primary dark:text-accent" />
                  ) : (
                    <ChevronDown size={18} className="text-gray-400" />
                  )}
                </div>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? "max-h-60 opacity-100 border-t border-border-color" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 py-5 text-xs sm:text-sm text-gray-600 dark:text-gray-350 leading-relaxed bg-gray-50/50 dark:bg-gray-900/20">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
