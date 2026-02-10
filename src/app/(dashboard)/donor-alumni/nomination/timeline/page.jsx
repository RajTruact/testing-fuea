"use client";
import React, { useState } from "react";
import {
  Check,
  Calendar,
  FileText,
  Users,
  MailOpen,
  Trophy,
  FileSliders,
  Notebook,
  CircleAlert,
} from "lucide-react";
import DonationButton from "@/src/components/ui/button/DonationButton";

const SelineTimeline = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [complete, setComplete] = useState(false);

  const steps = [
    {
      title: "Nominations Open",
      date: "Jan 1, 2025",
      icon: MailOpen,
      status: "upcoming",
    },
    {
      title: "Submission Period",
      date: "Till Mar 31, 2025",
      icon: Calendar,
      status: "active",
    },
    {
      title: "Award Ceremony",
      date: "Oct 15, 2025",
      icon: Trophy,
      status: "upcoming",
    },
  ];

  const getStatusColor = (status, index) => {
    const stepNumber = index + 1;
    if (complete || stepNumber < currentStep) return "bg-green-500";
    if (stepNumber === currentStep) return "bg-brand-500 dark:bg-brand-600";
    return "bg-gray-300 dark:bg-gray-700";
  };

  return (
    <div className=" dark:bg-gray-800 mt-7 rounded-xl p-5 shadow-[0_3px_10px_rgb(0,0,0,0.2)] border-l-4 border-brand-500">
      <div className="mx-auto">
        {/* Main Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
          <div className="mb-4 md:mb-0 flex gap-2 items-center">
            <Calendar className="w-6 h-6 text-brand-500 dark:text-brand-400 mb-2" />
            <h1 className="text-xl md:text-xl font-bold text-gray-800 dark:text-white mb-2">
              Nomination Timeline 2026
            </h1>
          </div>
        </div>

        {/* Timeline Stepper */}
        <div className="mb-12 ">
          <div className="flex flex-col md:flex-row items-center md:items-start ">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isActive = currentStep === index + 1;
              const isComplete = index + 2 < currentStep || complete;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col items-center w-full md:w-1/5 mb-8 md:mb-0`}
                >
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div
                      className={`hidden md:block absolute top-5 left-1/2 w-full h-0.5 ${
                        isComplete
                          ? "bg-brand-500 dark:bg-brand-400"
                          : "bg-gray-300 dark:bg-gray-700"
                      }`}
                    ></div>
                  )}

                  {/* Step Circle */}
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${getStatusColor(
                      step.status,
                      index,
                    )}`}
                  >
                    {isComplete ? (
                      <Check className="w-6 h-6 text-white" />
                    ) : (
                      <IconComponent
                        className={`w-5 h-5 ${
                          isActive
                            ? "text-white"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="text-center px-2 w-full">
                    <h3
                      className={`text-md font-semibold mb-2 ${
                        isActive || isComplete
                          ? "text-gray-800 dark:text-white"
                          : "text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm font-bold ${
                        isActive || isComplete
                          ? "text-gray-800 dark:text-white"
                          : "text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {step.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="my-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
        </div>

        {/* Bottom Section with Badges and Left Border */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* <div className="flex-1 ">
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-medium rounded-full text-sm">
                  Draft
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="px-3 py-1.5 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 font-medium rounded-full text-sm">
                  Submitted
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-medium rounded-full text-sm">
                  Final
                </span>
              </div>
            </div>
          </div> */}

          {/* Nominate Guideline Button - Right Side */}
          {/* <DonationButton>
            <CircleAlert className="w-4 h-4" />
            <span>Nominate Guideline</span>
          </DonationButton> */}
        </div>
      </div>
    </div>
  );
};

export default SelineTimeline;
