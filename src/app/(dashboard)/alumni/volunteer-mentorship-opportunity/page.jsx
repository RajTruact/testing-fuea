"use client";
import React from "react";
import { Hotel, ExternalLink, DollarSign, FileText } from "lucide-react";

const page = () => {
  const handleChargesClick = () => {
    window.open("https://www.iitk.ac.in/vh/2-uncategorised?start=5", "_blank");
  };

  const handleBookingClick = () => {
    window.open("https://www.iitk.ac.in/vh/forms", "_blank");
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 ">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-8 rounded-xl mb-5 hover:shadow-lg transition-all duration-300 dark:bg-gray-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-brand-500 dark:bg-brand-400 rounded-lg flex items-center justify-center">
              <Hotel className="w-5 h-5 text-white/90" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              Visitor Hostel Booking Portal
            </h1>
          </div>

          <p className="text-gray-600 dark:text-gray-300 pl-13">
            Book accommodation for your guests, family members, or official
            visitors at{" "}
            <span className="font-semibold text-brand-600 dark:text-brand-400">
              IIT Kanpur's Visitor Hostel
            </span>
            . Choose from multiple booking options based on your requirements.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 ">
          {/* Card 1: Visitor Hostel Charges */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="flex items-start flex-col gap-4 mb-4">
              <div className="w-12 h-12 bg-brand-500 dark:bg-brand-400 rounded-lg flex items-center justify-center flex-shrink-0">
                <Hotel className="w-6 h-6 text-white/90" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                  Visitor Hostel Charges
                </h2>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-6 flex-1">
              Access the main visitor hostel booking portal for alumni guests
              accommodation. Submit requests for family members, official
              visitors, or personal guests visiting the campus.
            </p>

            <div className="mt-auto">
              <button
                onClick={handleChargesClick}
                className="w-full py-3 px-4 bg-brand-500 hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-700 text-white font-medium rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <span>View Details</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Card 2: Request Your Booking */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="flex items-start flex-col gap-4 mb-4">
              <div className="w-12 h-12 bg-brand-500 dark:bg-brand-400 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-white/90" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                  Request Your Booking
                </h2>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-6 flex-1">
              Submit a booking request by filling out the required form and
              sending it via email or post.
            </p>

            <div className="mt-auto">
              <button
                onClick={handleBookingClick}
                className="w-full py-3 px-4 bg-brand-500 hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-700 text-white font-medium rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <span>Access Form</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
