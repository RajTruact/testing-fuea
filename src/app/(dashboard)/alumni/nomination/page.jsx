"use client";

import { useState } from "react";
import { Award, CheckCircle, Clock, NotepadTextDashed } from "lucide-react";
import NominationPage from "./nominationPage";
import FinalSubmitNomination from "./final-submit-nomination/page";
import SelineTimeline from "./timeline/page";

const Page = () => {
  const [activeTab, setActiveTab] = useState("nominations");

  return (
    <div className="bg-gray-50 dark:bg-gray-900 ">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-7 rounded-xl dark:bg-gray-800">
          <Award className="w-8 h-8 text-[#B04B34]" />
          <h1 className="text-2xl md:text2xl font-bold text-gray-800 dark:text-white">
            Alumni Award Nomination
          </h1>
        </div>
      </div>

      <div className="  dark:bg-gray-700 sm:p-6 p-2 rounded-xl bg-[#FEFEFE] shadow-[0px_0px_0px_1px_rgba(0,0,0,0.06),0px_1px_1px_-0.5px_rgba(0,0,0,0.06),0px_3px_3px_-1.5px_rgba(0,0,0,0.06),_0px_6px_6px_-3px_rgba(0,0,0,0.06),0px_12px_12px_-6px_rgba(0,0,0,0.06),0px_24px_24px_-12px_rgba(0,0,0,0.06)]">
        <div className="flex justify-between sm:flex-row flex-col">
          <div className="flex justify-center flex-col">
            <h2 className="mb-2 font-bold text-gray-700 text-xl">
              Award Categories
            </h2>
            <div className="rounded-lg shadow-sm  p-2 flex dark:border dark:border-brand-400">
              <button
                onClick={() => setActiveTab("nominations")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeTab === "nominations"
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
                  <span>All Awards </span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab("allNominations")}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-300 ${
                  activeTab === "allNominations"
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
                  <span> My Nominations</span>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="my-5 ">
          {/* Tab Content */}
          <div className="transition-all duration-300">
            {activeTab === "nominations" && (
              <>
                <NominationPage />
                <SelineTimeline />
              </>
            )}
            {activeTab === "allNominations" && <FinalSubmitNomination />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
