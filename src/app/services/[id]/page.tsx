import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Shield, CheckCircle2 } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { getResourceItem } from "@/lib/db-adapter";

type Props = {
  params: Promise<{ id: string }>;
};

export const revalidate = 0;

export default async function ServiceDetailPage(props: Props) {
  const { id } = await props.params;
  const service = await getResourceItem("services", id);

  if (!service) {
    notFound();
  }

  return (
    <div className="bg-background pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/services"
          className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-primary dark:hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft size={14} className="mr-1.5" />
          Back to Services
        </Link>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Guidelines & Description */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight">
              {service.title}
            </h1>
            
            {/* Visual Cover image */}
            <div
              className="h-80 w-full rounded-2xl bg-cover bg-center border border-border-color shadow-sm"
              style={{ backgroundImage: `url('${service.imageUrl}')` }}
            />

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-950 dark:text-white">Guidelines & Documentation</h2>
              <p className="text-sm text-gray-600 dark:text-gray-350 leading-relaxed">
                {service.details}
              </p>
            </div>

            {/* Credential items */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-card border border-border-color p-4 rounded-xl flex items-center space-x-3 shadow-sm">
                <Clock size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400">Processing Time</span>
                  <span className="text-xs font-semibold text-gray-800 dark:text-gray-250">Fast & Express</span>
                </div>
              </div>
              <div className="bg-card border border-border-color p-4 rounded-xl flex items-center space-x-3 shadow-sm">
                <Shield size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400">Security</span>
                  <span className="text-xs font-semibold text-gray-800 dark:text-gray-250">99% Success Rate</span>
                </div>
              </div>
              <div className="bg-card border border-border-color p-4 rounded-xl flex items-center space-x-3 shadow-sm">
                <CheckCircle2 size={20} className="text-accent shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-gray-400">Inquiry Mode</span>
                  <span className="text-xs font-semibold text-gray-800 dark:text-gray-250">Direct WhatsApp</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Pre-seeded Enquiry Form */}
          <div id="inquire" className="lg:col-span-5 w-full lg:sticky lg:top-24">
            <EnquiryForm layout="full" defaultService={service.title} />
          </div>

        </div>

      </div>
    </div>
  );
}
