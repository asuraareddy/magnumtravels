import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";

export default function ContactPage() {
  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            CONNECT WITH US
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Get in Touch With Our Travel Experts
          </h1>
          <p className="text-sm text-gray-550 dark:text-gray-400">
            Have questions about tourist visa guidelines, booking cancellations, or custom honeymoon packages? Submit the form or contact our Dubai office.
          </p>
        </div>

        {/* Form and info split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-2xl font-bold text-gray-955 dark:text-white">
              Magnum Headquarters
            </h2>
            
            <div className="grid grid-cols-1 gap-6">
              
              {/* Address Card */}
              <div className="bg-card border border-border-color p-5 rounded-2xl flex items-start space-x-4 shadow-sm">
                <div className="bg-primary/10 text-primary dark:text-accent p-3 rounded-xl shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Office Location</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                    RAG BIZ HQ, 1st Floor, Office No.13, Opp. Marriott Marquis, Business Bay, Dubai, UAE
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-card border border-border-color p-5 rounded-2xl flex items-start space-x-4 shadow-sm">
                <div className="bg-primary/10 text-primary dark:text-accent p-3 rounded-xl shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Call/WhatsApp Support</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-450 mt-1.5 flex flex-col space-y-1">
                    <a href="tel:+971502959606" className="hover:underline hover:text-primary dark:hover:text-accent">+971 502959606 (Manager)</a>
                    <a href="tel:+971503489606" className="hover:underline hover:text-primary dark:hover:text-accent">+971 503489606 (Bookings)</a>
                  </p>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-card border border-border-color p-5 rounded-2xl flex items-start space-x-4 shadow-sm">
                <div className="bg-primary/10 text-primary dark:text-accent p-3 rounded-xl shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Email Addresses</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-450 mt-1.5 flex flex-col space-y-1">
                    <a href="mailto:info@magnumtourism.com" className="hover:underline">info@magnumtourism.com</a>
                    <a href="mailto:bookings@magnumtourism.com" className="hover:underline">bookings@magnumtourism.com</a>
                  </p>
                </div>
              </div>

              {/* Working Hours Card */}
              <div className="bg-card border border-border-color p-5 rounded-2xl flex items-start space-x-4 shadow-sm">
                <div className="bg-primary/10 text-primary dark:text-accent p-3 rounded-xl shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-gray-900 dark:text-white">Business Hours</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">
                    Monday - Saturday: 09:00 AM - 07:00 PM <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 w-full">
            <EnquiryForm layout="full" defaultService="Holiday Packages" />
          </div>

        </div>

        {/* Embedded Map */}
        <div className="w-full h-96 rounded-2xl overflow-hidden shadow border border-border-color">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1471372863953!2d55.2678643!3d25.1983057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f69ce87372d63%3A0xe54d6faeb6f0923f!2sBusiness+Bay%2C+Dubai+-+United+Arab+Emirates!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Magnum Travel Office Map Location"
          ></iframe>
        </div>

      </div>
    </div>
  );
}
