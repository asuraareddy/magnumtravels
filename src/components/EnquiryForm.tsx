"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, AlertCircle } from "lucide-react";

interface EnquiryFormProps {
  layout?: "compact" | "full";
  defaultService?: string;
  defaultDestination?: string;
  onSuccessCallback?: () => void;
}

interface FormInputs {
  name: string;
  phone: string;
  whatsApp: boolean;
  email: string;
  destination: string;
  travelDate: string;
  service: string;
  message: string;
  adults?: number;
  children?: number;
}

const AVAILABLE_SERVICES = [
  "UAE Tourist Visa",
  "Global Visa Assistance",
  "Flight Ticket Booking",
  "Hotel Reservations",
  "Umrah & Ziyarah Packages",
  "Holiday Packages",
  "Desert Safari Dubai",
  "Luxury Car Rental",
  "Staycations",
  "Corporate Travel",
  "Group Tours",
  "Other Inquiry",
];

export default function EnquiryForm({
  layout = "full",
  defaultService = "",
  defaultDestination = "",
  onSuccessCallback,
}: EnquiryFormProps) {
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInputs>({
    defaultValues: {
      name: "",
      phone: "",
      whatsApp: true,
      email: "",
      destination: defaultDestination,
      travelDate: "",
      service: defaultService,
      message: "",
      adults: 1,
      children: 0,
    },
  });

  const onSubmit = async (data: FormInputs) => {
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const response = await fetch("/api/public/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || "Failed to submit enquiry.");
      }

      setSuccessMsg(resData.message || "Enquiry submitted successfully!");
      reset();
      if (onSuccessCallback) {
        onSuccessCallback();
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      setErrorMsg(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isCompact = layout === "compact";

  return (
    <div className={`w-full rounded-2xl glass p-6 sm:p-8 text-gray-800 dark:text-gray-100 ${isCompact ? "shadow-md" : "shadow-xl"}`}>
      <h3 className="text-xl font-bold mb-2 text-primary dark:text-white flex items-center">
        Plan Your Trip
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-6">
        Submit details below and our visa & holiday experts will reach out.
      </p>

      {successMsg && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 text-green-700 dark:text-green-400 rounded-lg flex items-start space-x-2 text-sm">
          <Check size={18} className="shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 rounded-lg flex items-start space-x-2 text-sm">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name & Phone Row */}
        <div className={`grid grid-cols-1 ${isCompact ? "" : "sm:grid-cols-2"} gap-4`}>
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Full Name *
            </label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              {...register("name", { required: "Name is required" })}
              className={`w-full text-sm bg-white/60 dark:bg-gray-800/60 border ${
                errors.name ? "border-red-500" : "border-border-color"
              } rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary`}
            />
            {errors.name && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.name.message}</span>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              placeholder="e.g. +971 50 123 4567"
              {...register("phone", { required: "Phone number is required" })}
              className={`w-full text-sm bg-white/60 dark:bg-gray-800/60 border ${
                errors.phone ? "border-red-500" : "border-border-color"
              } rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary`}
            />
            {errors.phone && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.phone.message}</span>
            )}
          </div>
        </div>

        {/* Email & Service Row */}
        <div className={`grid grid-cols-1 ${isCompact ? "" : "sm:grid-cols-2"} gap-4`}>
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="e.g. john@example.com"
              {...register("email")}
              className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Select Service *
            </label>
            <select
              {...register("service", { required: "Please select a service" })}
              className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="">Choose Service...</option>
              {AVAILABLE_SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.service && (
              <span className="text-[10px] text-red-500 mt-1 block">{errors.service.message}</span>
            )}
          </div>
        </div>

        {/* Destination & Travel Date Row */}
        <div className={`grid grid-cols-1 ${isCompact ? "" : "sm:grid-cols-2"} gap-4`}>
          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Destination
            </label>
            <input
              type="text"
              placeholder="e.g. Maldives, Europe, Turkey"
              {...register("destination")}
              className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
              Travel Date
            </label>
            <input
              type="date"
              {...register("travelDate")}
              className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary text-gray-500"
            />
          </div>
        </div>

        {/* Full layout items (Adults, Children, WhatsApp, Message) */}
        {!isCompact && (
          <>
            {/* Adults & Children */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
                  Adults (12+ yrs)
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  {...register("adults")}
                  className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
                  Children (0-11 yrs)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  {...register("children")}
                  className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-600 dark:text-gray-450 uppercase tracking-wide mb-1">
                Special Requests / Message
              </label>
              <textarea
                rows={3}
                placeholder="Share any special preferences, hotel ratings, flight budgets, etc."
                {...register("message")}
                className="w-full text-sm bg-white/60 dark:bg-gray-800/60 border border-border-color rounded-lg px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-primary"
              ></textarea>
            </div>

            {/* WhatsApp Checkbox */}
            <div className="flex items-center space-x-2 pt-2">
              <input
                type="checkbox"
                id="whatsApp"
                {...register("whatsApp")}
                className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4 accent-primary"
              />
              <label htmlFor="whatsApp" className="text-xs text-gray-600 dark:text-gray-400">
                I am active on this number for WhatsApp communication.
              </label>
            </div>
          </>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-bold py-3 rounded-lg shadow-md transition-colors duration-200 cursor-pointer flex items-center justify-center space-x-2"
        >
          {loading ? (
            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <span>Submit Travel Request</span>
          )}
        </button>
      </form>
    </div>
  );
}
