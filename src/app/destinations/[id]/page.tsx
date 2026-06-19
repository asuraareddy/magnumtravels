import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Landmark, DollarSign, Calendar } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { getResourceItem } from "@/lib/db-adapter";

type Props = {
  params: Promise<{ id: string }>;
};

export const revalidate = 0;

export default async function DestinationDetailPage(props: Props) {
  const { id } = await props.params;
  const destination = await getResourceItem("destinations", id);

  if (!destination) {
    notFound();
  }

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/destinations"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-primary dark:hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Back to Destinations
        </Link>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Itinerary Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="bg-accent/20 text-accent font-bold text-[10px] uppercase px-2.5 py-1 rounded-full w-fit">
                Featured Escape
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
                Luxury Journey to {destination.name}
              </h1>
            </div>

            {/* Visual Cover image */}
            <div
              className="h-80 w-full rounded-2xl bg-cover bg-center border border-border-color shadow-sm relative overflow-hidden"
              style={{ backgroundImage: `url('${destination.imageUrl}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Details Paragraph */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-950 dark:text-white flex items-center">
                <Landmark size={20} className="text-accent mr-2" />
                <span>Tour Overview & Itinerary</span>
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-350 leading-relaxed">
                {destination.details}
              </p>
            </div>

            {/* Quick credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-card border border-border-color p-4 rounded-xl flex items-center space-x-3 shadow-sm">
                <DollarSign size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400">Package Starts From</span>
                  <span className="text-xs font-semibold text-gray-800 dark:text-gray-250">{destination.price}</span>
                </div>
              </div>
              <div className="bg-card border border-border-color p-4 rounded-xl flex items-center space-x-3 shadow-sm">
                <Calendar size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400">Duration</span>
                  <span className="text-xs font-semibold text-gray-800 dark:text-gray-250">Customizable (4 - 10 Days)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pre-filled Booking Form */}
          <div id="book" className="lg:col-span-5 w-full lg:sticky lg:top-24">
            <EnquiryForm
              layout="full"
              defaultService="Holiday Packages"
              defaultDestination={destination.name}
            />
          </div>

        </div>

      </div>
    </div>
  );
}
