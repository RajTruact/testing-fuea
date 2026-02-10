"use client";
import React, { useState } from "react";
import GivingBackCards from "./GivingBackResource";
import GivingBackTime from "./GivingBackTime";
import Image from "next/image";
import { HeartHandshake } from "lucide-react";
import DonationButton from "@/src/components/ui/button/DonationButton";
import Link from "next/link";

const GivingBackPage = () => {
  const [activeTab, setActiveTab] = useState("resources");

  return (
    <div className="">
      <div className="MainHeaerContainer dark:bg-[#1C2637] rounded-xl bg-brand-400/10">
        <div
          className="flex border-l-4 border-[#AF4A31] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]
         sm:p-6 p-2 rounded-xl mb-5 justify-between sm:flex-row md:gap-5 flex-col sm:gap-1 gap-5"
        >
          <div className="textcCol">
            <div className="headingText flex gap-3 mb-3">
              <HeartHandshake className="w-7 h-7 text-[#AF4A31]" />
              <h1 className="sm:text-2xl font-bold text-gray-700 dark:text-white/90">
                Giving Back to IIT Kanpur
              </h1>
            </div>
            <p className=" mb-3 leading-6 text-gray-700 dark:text-white/90 ">
              Giving back to your Alma mater is not just a financial
              contribution, it is an emotional investment in the collective
              growth of IIT Kanpur. As alumni, you are bound by the lasting
              memories, experiences, and the profound sense of identity that the
              institute has bestowed upon you. It is a testament to the moments
              of inspiration, the camaraderie that shaped you, and the
              foundation that paved your paths to success. By giving back, you
              ensure that IITK continues to flourish, providing the same
              nurturing environment for generations to come. Your philanthropic
              gesture, not only honors your past but also invests in the promise
              of a vibrant and impactful future your Alma mater.
            </p>
            <Link href={"https://iitk.ac.in/dora/giveback/"} target="_blank">
              <DonationButton>Know More</DonationButton>
            </Link>
          </div>
          <div className="imgCol w-[100%]">
            <Image
              src={
                "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
              }
              className="rounded-xl"
              width={600}
              height={100}
            />
          </div>
        </div>
      </div>
      {/* Header */}
      <div className="  dark:bg-[#1C2637] sm:p-6 p-2 rounded-xl bg-[#FEFEFE] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
        <div className="flex justify-between sm:flex-row flex-col">
          <h1 className="sm:text-xl text-md font-bold text-brand-500 text-center mb-4">
            Giving Back
          </h1>
          <div className="flex justify-center">
            <div className="rounded-lg shadow-sm  p-2 flex dark:border dark:border-brand-400">
              <button
                onClick={() => setActiveTab("resources")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeTab === "resources"
                    ? "bg-brand-500 text-white shadow-md"
                    : "dark:text-white text-gray-700"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <span>Resources</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab("time")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeTab === "time"
                    ? "bg-brand-500 text-white shadow-md"
                    : "dark:text-white text-gray-700"
                }`}
              >
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span> Time</span>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="my-5 ">
          {/* Tab Content */}
          <div className="transition-all duration-300">
            {activeTab === "resources" && <GivingBackCards />}
            {activeTab === "time" && <GivingBackTime />}
          </div>
          <p className=" text-center mt-5 italic text-gray-700 dark:text-white/90">
            IIT Kanpur alumni contributing to campus development and student
            welfare
          </p>
        </div>
      </div>
      {/* Tab Navigation */}
    </div>
  );
};

export default GivingBackPage;
