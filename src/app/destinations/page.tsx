import React from "react";
import Link from "next/link";
import { getResourceList } from "@/lib/db-adapter";

export const revalidate = 0;

export default async function DestinationsPage() {
  const destinations = await getResourceList("destinations");

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            POPULAR VACATIONS
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Explore Handcrafted Itineraries
          </h1>
          <p className="text-sm text-gray-550 dark:text-gray-400">
            From the romantic beaches of Maldives to historical tours in Turkey, discover our catalog of premium holidays starting at absolute bargain packages.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col group"
            >
              {/* Cover Image */}
              <div className="h-60 w-full relative overflow-hidden bg-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${dest.imageUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                
                {/* Starting Price Tag */}
                <div className="absolute bottom-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow border border-accent/20">
                  From {dest.price}
                </div>
              </div>

              {/* Text details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="font-extrabold text-lg text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors">
                    {dest.name}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-455 leading-relaxed">
                    {dest.shortDescription}
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-border-color">
                  <Link
                    href={`/destinations/${dest.id}`}
                    className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                  >
                    View Tour Details
                  </Link>
                  <Link
                    href={`/destinations/${dest.id}#book`}
                    className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow transition-colors"
                  >
                    Book Tour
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
