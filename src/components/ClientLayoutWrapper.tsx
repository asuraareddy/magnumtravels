"use client";

import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FloatingCTA from "./FloatingCTA";
import EnquiryForm from "./EnquiryForm";
import { X } from "lucide-react";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header with trigger to open modal */}
      <Header onOpenBookingModal={openModal} />

      {/* Main content element */}
      <main className="flex-grow">{children}</main>

      {/* Footer component */}
      <Footer />

      {/* Floating CTA buttons */}
      <FloatingCTA />

      {/* Global Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={closeModal}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-2xl bg-background rounded-2xl overflow-y-auto max-h-[90vh] shadow-2xl z-10 border border-border-color animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-250 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors z-20"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Form wrapping */}
            <div className="p-1">
              <EnquiryForm
                layout="full"
                defaultService="Holiday Packages"
                onSuccessCallback={() => {
                  setTimeout(() => {
                    closeModal();
                  }, 3000); // Close modal 3s after successful submission
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
