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
  MessageSquare,
  Star,
} from "lucide-react";
import { FaChalkboardTeacher } from "react-icons/fa";
import TextArea from "@/src/components/ui/input/TextArea";
import toast from "react-hot-toast";
import Button from "@/src/components/ui/button/Button";
import DonationButton from "@/src/components/ui/button/DonationButton";

const programsData = {
  "2024-25": [
    {
      name: "Insight Scholarship",
      impact: "12 Student Supported",
      id: "program-a",
      icon: GraduationCap,
      bgColor: "bg-brand-400",
      textColor: "text-white",
    },
    {
      name: "Faculty Futures Fund",
      impact: "8 Faculty Members Funded",
      id: "program-b",
      icon: BanknoteIcon,
      bgColor: "bg-brand-400",
      textColor: "text-white",
    },
    {
      name: "Perspectives: A Lecture Series",
      impact: "15 Sessions Conducted",
      id: "program-c",
      icon: FaChalkboardTeacher,
      bgColor: "bg-brand-400",
      textColor: "text-white",
    },
    {
      name: "India Network Foundation Travel Grant",
      impact: "24 Travel Grants Awarded",
      id: "program-d",
      icon: Network,
      bgColor: "bg-brand-400",
      textColor: "text-white",
    },
  ],
  "2023-24": [
    {
      name: "Faculty Futures Fund",
      impact: "10 Faculty Members Funded",
      id: "program-b",
      icon: BanknoteIcon,
      bgColor: "bg-brand-400",
      textColor: "text-white",
    },
    {
      name: "Perspectives: A Lecture Series",
      impact: "12 Sessions Conducted",
      id: "program-c",
      icon: FaChalkboardTeacher,
      bgColor: "bg-brand-400",
      textColor: "text-gray-800",
    },
    {
      name: "India Network Foundation Travel Grant",
      impact: "20 Travel Grants Awarded",
      id: "program-d",
      icon: Network,
      bgColor: "bg-brand-400",
      textColor: "text-gray-800",
    },
  ],
  "2022-23": [
    {
      name: "Perspectives: A Lecture Series",
      impact: "8 Sessions Conducted",
      id: "program-c",
      icon: FaChalkboardTeacher,
      bgColor: "bg-brand-400",
      textColor: "text-gray-800",
    },
    {
      name: "India Network Foundation Travel Grant",
      impact: "18 Travel Grants Awarded",
      id: "program-d",
      icon: Network,
      bgColor: "bg-brand-400",
      textColor: "text-gray-800",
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
  const [rating, setRating] = useState(0);

  const [feedbackData, setFeedbackData] = useState({
    rating: 0,
    comment: "",
    suggestions: "",
  });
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

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Feedback submitted:", {
        program: selectedProgram,
        feedback: feedbackData,
      });

      // Show success message or handle response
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
        href={`/donor-alumni/initiated-programs/view-beneficiaries-details/${programId}`}
        className={`${baseButtonClass} ${enabledButtonClass}`}
      >
        <Users className="w-4 h-4" />
        View Recipient
      </Link>,
    );

    switch (programId) {
      case "program-a":
        // For program-a: Only Feedback is enabled, others disabled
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
        // Only View Recipient and Feedback are enabled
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
        // View Recipient, Report, FRL, and Feedback are enabled
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-programs/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-programs/view-frl/${programId}`}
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
        // UC is disabled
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
        // All links are enabled
        links.push(
          <Link
            key="report"
            href={`/donor-alumni/initiated-programs/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-programs/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <Link
            key="uc"
            href={`/donor-alumni/initiated-programs/view-uc/${programId}`}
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

    // All programs have View Recipient
    links.push(
      <Link
        key="beneficiaries"
        href={`/donor-alumni/initiated-programs/view-beneficiaries-details/${programId}`}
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
            href={`/donor-alumni/initiated-programs/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-programs/view-frl/${programId}`}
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
            href={`/donor-alumni/initiated-programs/view-report/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileText className="w-4 h-4" />
            View Report
          </Link>,
          <Link
            key="frl"
            href={`/donor-alumni/initiated-programs/view-frl/${programId}`}
            className={`${baseButtonClass} ${enabledButtonClass}`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            View FRL
          </Link>,
          <Link
            key="uc"
            href={`/donor-alumni/initiated-programs/view-uc/${programId}`}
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
              Your Initiated Programs
            </h1>
          </div>
          <p className="mt-5 dark:text-white/90 text-gray-800">
            Manage and track all programs you have initiated at IIT Kanpur. View
            recipients, reports, and documentation for each program.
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
            const cardGradient = getCardGradient(index);

            return (
              <div
                key={p.id}
                className="bg-white hover:border-1 hover:border-brand-500  rounded-xl shadow-sm border  dark:bg-gray-700 dark:border-white/[0.05] hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Program Info */}
                  <div
                    className={`flex flex-col  gap-4 ${cardGradient} rounded-tl-xl rounded-bl-xl w-full sm:w-64 p-5`}
                  >
                    <div className={`p-3 rounded-lg bg-white/20 w-fit`}>
                      <IconComponent size={24} className="text-white " />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-md sm:text-lg font-semibold text-white">
                        {p.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/90 mt-1">
                        {p.impact}
                      </p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap sm:flex-nowrap gap-2 p-4 w-full sm:w-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
                      {getProgramLinksList(p.id, p).map((link, linkIndex) => (
                        <div key={linkIndex} className="flex-shrink-0">
                          {link}
                        </div>
                      ))}
                    </div>
                  </div>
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
            const cardGradient = getCardGradient(index);

            return (
              <div
                key={p.id}
                className="hover:border-1 border-brand-500 rounded-xl bg-white dark:bg-gray-700 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] hover:shadow-lg transition-all duration-200"
              >
                {/* Icon and Title Section */}
                <div
                  className={`shadow-theme-sm p-6 border rounded-tl-xl rounded-tr-xl border-gray-200 dark:border-white/[0.05] ${cardGradient} text-white`}
                >
                  <div className="flex gap-3 mb-4 flex-col">
                    <div className="p-3 bg-white/20 rounded-xl w-fit">
                      <IconComponent size={30} className="text-white " />
                    </div>
                    <h3 className="sm:text-lg text-md font-bold text-white/90">
                      {p.name}
                    </h3>
                  </div>

                  {/* Impact Section */}
                  <p className="sm:text-sm text-white/90 text-xs font-semibold">
                    {p.impact}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-5 flex-wrap p-5">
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
                  Insight Scholarships Program Feedback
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
