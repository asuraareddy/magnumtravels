import React from "react";
import Link from "next/link";
import LucideIcon from "@/components/LucideIcon";
import { getResourceList } from "@/lib/db-adapter";

export const revalidate = 0;

export default async function ServicesPage() {
  const services = await getResourceList("services");

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary dark:text-accent font-bold text-xs uppercase tracking-widest border-b-2 border-accent pb-1">
            OUR CATALOG
          </span>
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
            Magnum Travel & Visa Services
          </h1>
          <p className="text-sm text-gray-550 dark:text-gray-400">
            From single-entry express tourist visas and worldwide flight tickers to luxury staycation reserves in the middle of Dubai, discover our complete travel agency services.
          </p>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-card border border-border-color rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col group"
            >
              {/* Cover Photo */}
              <div className="h-52 w-full relative overflow-hidden bg-gray-200">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${srv.imageUrl}')` }}
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                {/* Dynamic Icon */}
                <div className="absolute top-4 left-4 bg-primary text-white p-2.5 rounded-xl shadow-md border border-accent/20">
                  <LucideIcon name={srv.iconName} size={20} />
                </div>
              </div>

              {/* Text Detail */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="font-extrabold text-lg text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors">
                    {srv.title}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">
                    {srv.description}
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-border-color">
                  <Link
                    href={`/services/${srv.id}`}
                    className="text-primary dark:text-accent hover:underline text-xs font-semibold"
                  >
                    Read Guidelines
                  </Link>
                  <Link
                    href={`/services/${srv.id}#inquire`}
                    className="bg-primary hover:bg-primary-hover text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow transition-colors"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom request section */}
        <div className="mt-16 bg-primary dark:bg-primary-dark rounded-2xl p-8 text-center text-white space-y-4 max-w-4xl mx-auto shadow-lg border border-accent/25">
          <h3 className="text-xl sm:text-2xl font-extrabold text-accent">You Name It, We Will Do It</h3>
          <p className="text-sm text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Need a bespoke itinerary, group charter transport, or assistance with specialized corporate travel accounts? Our experienced consultants are on standby.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block bg-white hover:bg-gray-100 text-primary dark:text-primary-dark font-extrabold text-xs px-8 py-3.5 rounded-lg shadow-md transition-colors"
            >
              Contact Consultant Now
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
