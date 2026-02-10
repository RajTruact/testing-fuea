"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  List,
  Grid,
  ChevronDown,
  GraduationCap,
  BanknoteIcon,
  Network,
  X,
  Send,
  CalendarRange,
  Users,
  FileText,
  FileSpreadsheet,
  Receipt,
  MessageCircle,
  UserCheck,
  IndianRupee,
  User,
  Plane,
  CheckCircle,
  Clock,
  Star,
  MessageSquare,
} from "lucide-react";
import { FaChalkboardTeacher } from "react-icons/fa";
import TextArea from "@/src/components/ui/input/TextArea";
import toast from "react-hot-toast";
import Button from "@/src/components/ui/button/Button";
import DonationButton from "@/src/components/ui/button/DonationButton";

const programsData = {
  "2024-25": [
    {
      name: "HCL Foundation Scholarship",
      impact: "12 Student",
      id: "program-a",
      icon: GraduationCap,
      icon1: IndianRupee,
      icon1Text: "5.2L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
    {
      name: "Global Health Innovation Grants",
      impact: "8 Faculty ",
      id: "program-b",
      icon: User,
      icon1: IndianRupee,
      icon1Text: "25L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
    {
      name: "CSR for Education Initiative",
      impact: "15 Sessions",
      id: "program-c",
      icon: FaChalkboardTeacher,
      icon1: IndianRupee,
      icon1Text: "8.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "completed",
    },
    {
      name: "Gangwal School Travel Grants",
      impact: "24  Grants ",
      id: "program-d",
      icon: Plane,
      icon1: IndianRupee,
      icon1Text: "18.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "completed",
    },
  ],
  "2023-24": [
    {
      name: "Global Health Innovation Grants",
      impact: "8 Faculty ",
      id: "program-b",
      icon: User,
      icon1: IndianRupee,
      icon1Text: "25L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
    {
      name: "CSR for Education Initiative",
      impact: "15 Sessions ",
      id: "program-c",
      icon: FaChalkboardTeacher,
      icon1: IndianRupee,
      icon1Text: "8.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "completed",
    },
    {
      name: "Gangwal School Travel Grants",
      impact: "24  Grants ",
      id: "program-d",
      icon: Plane,
      icon1: IndianRupee,
      icon1Text: "18.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
  ],
  "2022-23": [
    {
      name: "CSR for Education Initiative",
      impact: "15 Sessions ",
      id: "program-c",
      icon: FaChalkboardTeacher,
      icon1: IndianRupee,
      icon1Text: "8.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
    {
      name: "Gangwal School Travel Grants",
      impact: "24  Grants ",
      id: "program-d",
      icon: Plane,
      icon1: IndianRupee,
      icon1Text: "18.5L Funding",
      bgColor: "bg-brand-400",
      textColor: "text-white",
      status: "active",
    },
  ],
};

const financialYears = ["2024-25", "2023-24", "2022-23"];

const Page = () => {
  const [layout, setLayout] = useState("card");
  const [selectedYear, setSelectedYear] = useState("2024-25");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [feedbackData, setFeedbackData] = useState({
    rating: 0,
    comment: "",
    suggestions: "",
  });
  const [rating, setRating] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentPrograms = programsData[selectedYear] || [];

  const getCardGradient = (index) => {
    return "bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400";
  };

  const openFeedbackModal = (program) => {
    setSelectedProgram(program);
    console.log(program);
    setFeedbackData({
      rating: 0,
      comment: "",
      suggestions: "",
    });
    setIsFeedbackModalOpen(true);
  };

  const closeFeedbackModal = () => {
    setIsFeedbackModalOpen(false);
    setSelectedProgram(null);
    setFeedbackData({
      rating: 0,
      comment: "",
      suggestions: "",
    });
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Feedback submitted:", {
        program: selectedProgram,
        feedback: feedbackData,
      });

      toast.success("Thank you for your feedback!");
      closeFeedbackModal();
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("Failed to submit feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleStarClick = (index) => {
    setRating(index + 1);
  };

  const getProgramLinks = (programId, program) => {
    const links = [];
    const baseButtonClass =
      "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ease-in-out transform hover:scale-[1.02] active:scale-[0.98] shadow-sm";
    const enabledButtonClass =
      "bg-brand-500 hover:bg-brand-600 text-white border border-brand-500";
    const disabledButtonClass =
      "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200";

    // All programs have View Recipient
    links.push(
      <Link
        key="beneficiaries"
        href={`/donor-alumni/initiated-projects/view-beneficiaries-details/${programId}`}
        className={`${baseButtonClass} ${enabledButtonClass}`}
      >
        <Users className="w-4 h-4" />
        View Recipient
      </Link>,
    );

    switch (programId) {
      case "program-a":
        return [
          ...links,
          <button
            key="report"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </button>,
          <button
            key="frl"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </button>,
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        ];

      case "program-b":
        return [
          ...links,
          <button
            key="report"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </button>,
          <button
            key="frl"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </button>,
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        ];

      case "program-c":
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-projects/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-projects/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        );
        links.push(
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
        );
        return links;

      case "program-d":
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-projects/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-projects/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <Link
            key="uc"
            href={`/donor-alumni/initiated-projects/view-uc/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </Link>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        );
        return links;

      default:
        return links;
    }
  };

  const getProgramLinksList = (programId, program) => {
    const links = [];
    const baseButtonClass =
      "w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ease-in-out";
    const enabledButtonClass =
      "bg-brand-500 hover:bg-brand-600 text-white border border-brand-500";
    const disabledButtonClass =
      "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200";

    links.push(
      <Link
        key="beneficiaries"
        href={`/donor-alumni/initiated-projects/view-beneficiaries-details/${programId}`}
        className={`${baseButtonClass} ${enabledButtonClass}`}
      >
        <Users className="w-4 h-4" />
        View Recipient
      </Link>,
    );

    switch (programId) {
      case "program-a":
        return [
          ...links,
          <button
            key="report"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </button>,
          <button
            key="frl"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </button>,
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        ];

      case "program-b":
        return [
          ...links,
          <button
            key="report"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </button>,
          <button
            key="frl"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </button>,
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        ];

      case "program-c":
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-projects/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-projects/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        );
        links.push(
          <button
            key="uc"
            disabled
            className={`${baseButtonClass} ${disabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </button>,
        );
        return links;

      case "program-d":
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-projects/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-projects/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <Link
            key="uc"
            href={`/donor-alumni/initiated-projects/view-uc/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <Receipt className="w-4 h-4" />
            View UC
          </Link>,
          <button
            key="feedback"
            onClick={() => openFeedbackModal(program)}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <MessageCircle className="w-4 h-4" />
            Feedback
          </button>,
        );
        return links;

      default:
        return links;
    }
  };

  return (
    <div className="w-full h-full">
      <div className="headingAndFilter ">
        <div className="mb-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-5 rounded-xl dark:bg-gray-800 bg-white">
          <div className="flex items-center gap-3">
            <CalendarRange className="w-8 h-8 text-[#B04B34] dark:text-brand-400" />
            <h1 className="text-2xl md:text2xl font-bold text-gray-800 dark:text-white">
              Initiated Projects
            </h1>
          </div>
          <p className="mt-5 dark:text-white/90 text-gray-800">
            Manage and track all projects you have initiated at IIT Kanpur. View
            recipients, reports, and documentation.
          </p>
        </div>
      </div>

      <div className="mb-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-5 rounded-xl dark:bg-gray-800 bg-white flex justify-between items-center">
        {/* Financial Year Filter */}
        <div className="relative sm:flex gap-2 items-center hidden">
          <h4 className="dark:text-white/90 font-bold text-gray-600">
            Financial Year
          </h4>
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors min-w-[120px] justify-between"
            >
              <span>FY {selectedYear}</span>
              <ChevronDown
                size={16}
                className={`transition-transform ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg z-10">
                {financialYears.map((year) => (
                  <button
                    key={year}
                    onClick={() => {
                      setSelectedYear(year);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                      selectedYear === year
                        ? "bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400"
                        : "text-gray-700 dark:text-gray-200"
                    }`}
                  >
                    FY {year}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Layout switcher */}
        <div className="filterAndLayout items-center gap-2 flex">
          <h4 className="dark:text-white/90 font-bold text-gray-500">View :</h4>
          <div className="flex bg-gray-100 dark:bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setLayout("card")}
              className={`p-2 rounded-md transition-colors flex gap-1.5 items-center dark:text-white/90 ${
                layout === "card"
                  ? "bg-brand-500 dark:bg-brand-500 shadow-sm dark:text-white/90 text-white font-semibold"
                  : "hover:bg-white/50 dark:hover:bg-white/5"
              }`}
            >
              <Grid
                size={18}
                className={layout === "card" ? "text-white" : "text-gray-500"}
              />
              Grid
            </button>
            <button
              onClick={() => setLayout("list")}
              className={`p-2 rounded-md transition-colors flex gap-1.5 items-center dark:text-white/90 ${
                layout === "list"
                  ? "bg-brand-500 dark:bg-brand-500 shadow-sm dark:text-white/90 text-white font-semibold"
                  : "hover:bg-white/50 dark:hover:bg-white/5"
              }`}
            >
              <List
                size={18}
                className={layout === "list" ? "text-white" : "text-gray-500"}
              />
              List
            </button>
          </div>
        </div>
      </div>

      {/* Close dropdown when clicking outside */}
      {isDropdownOpen && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}

      {/* List Layout */}
      {layout === "list" && (
        <div className="space-y-4 cursor-pointer">
          {currentPrograms.map((p, index) => {
            const IconComponent = p.icon;
            const Icon1Component = p.icon1;

            return (
              <div
                key={p.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-white/[0.05] hover:shadow-md transition-shadow p-6 hover:border-1 hover:border-brand-500 dark:hover:border-white"
              >
                {/* Header with title and status */}
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                    {p.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    {p.status === "active" ? (
                      <>
                        <span className="text-sm font-bold text-brand-600 bg-brand-100 px-4 py-1.5 rounded-full">
                          Active
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-sm font-bold text-brand-600 bg-brand-100 px-4 py-1.5 rounded-full">
                          Completed
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Two icons in a row */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* <div className="flex flex-col items-center gap-3 p-3 rounded-lg">
                    <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                      <IconComponent className="w-7 h-7 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div>
                      <p className=" text-brand-600 dark:text-white uppercase font-bold">
                        {p.impact}
                      </p>
                    </div>
                  </div> */}
                  <div className="flex flex-col items-center gap-3 p-3  rounded-lg">
                    <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                      <Icon1Component className="w-7 h-7 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div>
                      <p className=" text-brand-600 dark:text-white uppercase font-bold">
                        {p.icon1Text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {getProgramLinksList(p.id, p).map((link, linkIndex) => (
                    <div key={linkIndex} className="flex-shrink-0">
                      {link}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Card Layout */}
      {layout === "card" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 cursor-pointer">
          {currentPrograms.map((p, index) => {
            const IconComponent = p.icon;
            const Icon1Component = p.icon1;

            return (
              <div
                key={p.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-white/[0.05] hover:shadow-lg transition-all duration-200 p-6 hover:border-1 hover:border-brand-500"
              >
                {/* Header with title and status */}
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                    {p.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    {p.status === "active" ? (
                      <>
                        <span className="text-sm font-bold text-brand-600 bg-brand-100 px-4 py-1.5 rounded-full">
                          Active
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="text-sm font-bold text-brand-600 bg-brand-100 px-4 py-1.5 rounded-full">
                          Completed
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Two icons in a row */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {/* <div className="flex flex-col items-center gap-3 p-3 rounded-lg">
                    <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                      <IconComponent className="w-7 h-7 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div>
                      <p className=" text-brand-600 dark:text-white uppercase font-bold">
                        {p.impact}
                      </p>
                    </div>
                  </div> */}
                  <div className="flex flex-col items-center gap-3 p-3  rounded-lg">
                    <div className="p-2 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                      <Icon1Component className="w-7 h-7 text-brand-600 dark:text-brand-400" />
                    </div>
                    <div>
                      <p className=" text-brand-600 dark:text-white uppercase font-bold">
                        {p.icon1Text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  {getProgramLinks(p.id, p).map((link, linkIndex) => (
                    <div key={linkIndex} className="flex">
                      {link}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {currentPrograms.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No programs found for FY {selectedYear}
        </div>
      )}

      {/* Feedback Modal */}
      {isFeedbackModalOpen && selectedProgram && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-99 p-4 ">
          <div className="bg-white dark:bg-gray-800  w-full max-w-2xl shadow-xl rounded-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 gap-1 dark:border-gray-700 bg-brand-500 ">
              {selectedProgram.id === "program-a" ? (
                <h3 className="text-xl font-semibold text-white flex gap-1.5 items-center">
                  <MessageSquare className="text-white fill-white" />
                  HCL Foundation Scholarships Project Feedback
                </h3>
              ) : (
                <h3 className="text-xl font-semibold text-white flex gap-1.5 items-center">
                  <MessageSquare className="text-white fill-white" />
                  {selectedProgram.name} Project Feedback
                </h3>
              )}

              <button
                onClick={closeFeedbackModal}
                className="p-2  rounded-lg transition-colors  dark:text-gray-400 text-white"
                disabled={isSubmitting}
              >
                <X size={20} />
              </button>
            </div>

            {/* Comment Section */}

            {/* Modal Content */}
            <div className="p-6">
              <h2 className="font-semibold text-gray-600 text-lg mb-4">
                Your feedback helps us improve the program for future
                beneficiaries.
              </h2>
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rating
                </label>

                {/* Stars */}
                <div className="flex items-center gap-2 mb-4 ">
                  {[...Array(5)].map((_, index) => (
                    <button
                      key={index}
                      onClick={() => handleStarClick(index)}
                      className="p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 rounded-full"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          index < rating
                            ? "fill-yellow-500 text-yellow-500 dark:fill-yellow-400 dark:text-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {/* 
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {rating === 0
                    ? "Select a rating"
                    : `${rating} star${rating > 1 ? "s" : ""} selected`}
                </p> */}
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Feedback
                </label>
                <TextArea
                  value={feedbackData.comment}
                  onChange={(e) =>
                    setFeedbackData((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  placeholder="Share your thoughts about this program..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                  rows={3}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Suggestions for Improvement
                </label>
                <TextArea
                  value={feedbackData.comment}
                  onChange={(e) =>
                    setFeedbackData((prev) => ({
                      ...prev,
                      comment: e.target.value,
                    }))
                  }
                  placeholder="Any Specific Suggestions to enhance this program..."
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
                  rows={3}
                />
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={closeFeedbackModal}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <DonationButton
                  type="submit"
                  className="flex items-center px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                  // onSubmit={handleFeedbackSubmit}
                  onClick={handleFeedbackSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Submit Feedback
                    </>
                  )}
                </DonationButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
