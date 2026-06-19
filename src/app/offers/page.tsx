import React from "react";
import Link from "next/link";
import { Calendar, Tag } from "lucide-react";
import { getResourceList } from "@/lib/db-adapter";

export const revalidate = 0;

export default async function OffersPage() {
  const offers = await getResourceList("offers");

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            PROMOTIONS
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Magnum Exclusive Travel Deals
          </h1>
          <p className="text-sm text-gray-550 dark:text-gray-400">
            Avail of seasonal price cuts on popular tourist packages, direct flights, and visa submissions. Act fast—these rates are time-sensitive!
          </p>
        </div>

        {/* Offers list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((off) => (
            <div
              key={off.id}
              className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm flex flex-col group hover:border-primary/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="h-56 w-full relative overflow-hidden bg-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${off.imageUrl}')` }}
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded shadow-md border border-accent/20 flex items-center space-x-1">
                  <Tag size={10} />
                  <span>Promo Deal</span>
                </div>
              </div>

              {/* Text */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="font-extrabold text-lg text-gray-900 dark:text-white leading-tight">
                    {off.title}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                    {off.description}
                  </p>
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-red-500 pt-2">
                    <Calendar size={12} />
                    <span>Booking Deadline: {off.expiryDate}</span>
                  </div>
                </div>
                <div className="pt-4 border-t border-border-color">
                  <Link
                    href={`/contact?service=Offers Inquiry&destination=${encodeURIComponent(off.title)}`}
                    className="w-full text-center block bg-primary hover:bg-primary-hover text-white text-xs font-bold py-3 rounded-lg transition-colors shadow"
                  >
                    {off.buttonText || "Inquire Offer"}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
