"use client";
import React, { useState, useEffect, useMemo } from "react";
import Input from "@/src/components/ui/input/InputField";
import Button from "@/src/components/ui/button/Button";
import {
  X,
  Download,
  Eye,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Filter,
} from "lucide-react";
import TextArea from "@/src/components/ui/input/TextArea";
import toast from "react-hot-toast";
import Checkbox from "@/src/components/ui/input/Checkbox";

// Sample nomination data with new nomenclature
const initialNominationData = [
  {
    id: 1,
    category: "SKDA",
    awardCategory: "All Nominations", // Changed from "Shortlisted"
    name: "Ms. Priya Sharma",
    achievement: "Research Excellence",
    organization: "Innovation Labs",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg",
    remarks: "",
  },
  {
    id: 2,
    category: "SKDA",
    awardCategory: "Shortlisted Level 2", // Changed from "Shortlisted Level 2"
    name: "Dr. Anjali Mehta",
    achievement: "Academic Leadership",
    organization: "Global Education Trust",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg",
    remarks: "",
  },
  {
    id: 3,
    category: "SKDA",
    awardCategory: "Grand Shortlisted", // Changed from "Received"
    name: "Ms. Kavita Paliwal",
    achievement: "Professional Excellence",
    organization: "Service of Humanity at Tech Corp",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    remarks: "",
  },
  {
    id: 4,
    category: "SKDA",
    awardCategory: "Shortlisted Level 1", // Changed from "Final Shortlist"
    name: "Prof. Rahul Yadav",
    achievement: "Professional Excellence",
    organization: "Service of Humanity at Edu Foundation",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg",
    remarks: "",
  },
  {
    id: 5,
    category: "SKDA",
    awardCategory: "Shortlisted Level 2", // Changed from "Grand Shortlist"
    name: "Dr. Sanjay Verma",
    achievement: "Community Service",
    organization: "Social Welfare Organization",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/450212/pexels-photo-450212.jpeg",
    remarks: "",
  },
  {
    id: 6,
    category: "SKDA",
    awardCategory: "All Nominations", // Changed from "Received"
    name: "Ms. Neha Gupta",
    achievement: "Young Innovator",
    organization: "Startup Ventures",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    remarks: "",
  },
  {
    id: 7,
    category: "SKDA",
    awardCategory: "All Nominations", // Changed from "Received"
    name: "Dr. Rajesh Kumar",
    achievement: "Industry Collaboration",
    organization: "Corporate Solutions Inc",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
    remarks: "",
  },
  {
    id: 8,
    category: "SKDA",
    awardCategory: "Grand Shortlisted", // Changed from "Final Shortlist"
    name: "Mr. Amit Kumar",
    achievement: "Academics Excellence",
    organization: "Service of Humanity at Research Institute",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/34921100/pexels-photo-34921100.jpeg",
    remarks: "",
  },
  {
    id: 9,
    category: "SKDA",
    awardCategory: "All Nominations", // Changed from "Received"
    name: "Prof. Meena Singh",
    achievement: "Educational Reform",
    organization: "National Education Board",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    remarks: "",
  },
  {
    id: 10,
    category: "SKDA",
    awardCategory: "All Nominations", // Changed from "Received"
    name: "Ms. Pratibha Gupta",
    achievement: "Young Innovator",
    organization: "Startup Ventures",
    pdfUrl:
      "https://publicbucket-development.zohostratus.in/pdf/Awards%20Nominations%20Profile%20-%20Format.pdf",
    imageUrl:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    remarks: "",
  },
];

// Filter configuration
const filterOperators = [
  { value: "contains", label: "Contains" },
  { value: "isEmpty", label: "Is Empty" },
  { value: "isNotEmpty", label: "Is Not Empty" },
  { value: "startsWith", label: "Starts With" },
  { value: "endsWith", label: "Ends With" },
];

const columnOptions = [
  // { value: "category", label: "Category" },
  { value: "name", label: "Name" },
  { value: "achievement", label: "Achievement" },
  { value: "organization", label: "Organization" },
];

// Filter Logic
const applyFilters = (data, filters) => {
  const activeFilters = filters.filter(
    (filter) => filter.isActive && filter.column
  );

  if (!activeFilters.length) {
    return data;
  }

  return data.filter((item) => {
    return activeFilters.every((filter) => {
      const itemValue = String(item[filter.column] || "").toLowerCase();
      const filterValue = filter.value.toLowerCase();

      switch (filter.operator) {
        case "contains":
          return itemValue.includes(filterValue);
        case "isEmpty":
          return !itemValue.trim();
        case "isNotEmpty":
          return !!itemValue.trim();
        case "startsWith":
          return itemValue.startsWith(filterValue);
        case "endsWith":
          return itemValue.endsWith(filterValue);
        default:
          return true;
      }
    });
  });
};

// Filter Sidebar Component
const FilterSidebar = ({
  isOpen,
  onClose,
  filters,
  onFiltersChange,
  onApplyFilters,
}) => {
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [localFilters, setLocalFilters] = useState([]);

  useEffect(() => {
    if (isOpen) {
      if (filters.length > 0) {
        setLocalFilters(filters);
        setSelectedColumns(filters.map((filter) => filter.column));
      } else {
        setLocalFilters([]);
        setSelectedColumns([]);
      }
    }
  }, [isOpen, filters]);

  const handleColumnToggle = (column) => {
    if (selectedColumns.includes(column)) {
      setSelectedColumns((prev) => prev.filter((col) => col !== column));
      setLocalFilters((prev) =>
        prev.filter((filter) => filter.column !== column)
      );
    } else {
      setSelectedColumns((prev) => [...prev, column]);
      setLocalFilters((prev) => [
        ...prev,
        {
          column,
          operator: "contains",
          value: "",
          isActive: true,
        },
      ]);
    }
  };

  const handleSelectAll = () => {
    if (selectedColumns.length === columnOptions.length) {
      setSelectedColumns([]);
      setLocalFilters([]);
    } else {
      const allColumns = columnOptions.map((col) => col.value);
      setSelectedColumns(allColumns);
      setLocalFilters(
        allColumns.map((column) => ({
          column,
          operator: "contains",
          value: "",
          isActive: true,
        }))
      );
    }
  };

  const updateFilter = (column, updatedFilter) => {
    setLocalFilters((prev) =>
      prev.map((filter) => (filter.column === column ? updatedFilter : filter))
    );
  };

  const removeFilter = (column) => {
    setSelectedColumns((prev) => prev.filter((col) => col !== column));
    setLocalFilters((prev) =>
      prev.filter((filter) => filter.column !== column)
    );
  };

  const handleApply = () => {
    if (localFilters.length === 0) {
      toast.error("Please select at least one column to filter");
      return;
    }

    onFiltersChange(localFilters);
    onApplyFilters();
    onClose();
  };

  const handleReset = () => {
    setSelectedColumns([]);
    setLocalFilters([]);
    onFiltersChange([]);
    onApplyFilters();
    onClose();
  };

  return (
    <>
      <div
        className={`
          fixed top-[64px] right-0 h-full sm:w-96 w-72 bg-white dark:bg-gray-900 shadow-xl z-50 transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Search Filters
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-gray-300" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                    Select Columns
                  </h3>
                  <button
                    onClick={handleSelectAll}
                    className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                  >
                    {selectedColumns.length === columnOptions.length
                      ? "Deselect All"
                      : "Select All"}
                  </button>
                </div>

                <div className="border border-gray-200 dark:border-gray-700 rounded-lg max-h-80 overflow-y-auto">
                  {columnOptions.map((column) => {
                    const isSelected = selectedColumns.includes(column.value);
                    const filter = localFilters.find(
                      (f) => f.column === column.value
                    );

                    return (
                      <div key={column.value}>
                        <label className="flex items-center p-3 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                          <Checkbox
                            checked={isSelected}
                            onChange={() => handleColumnToggle(column.value)}
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                            {column.label}
                          </span>
                        </label>

                        {isSelected && filter && (
                          <div className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
                            <div className="space-y-3">
                              <div>
                                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                                  Condition
                                </label>
                                <select
                                  value={filter.operator}
                                  onChange={(e) =>
                                    updateFilter(column.value, {
                                      ...filter,
                                      operator: e.target.value,
                                      value: "",
                                    })
                                  }
                                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                                >
                                  {filterOperators.map((operator) => (
                                    <option
                                      key={operator.value}
                                      value={operator.value}
                                    >
                                      {operator.label}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {filter.operator !== "isEmpty" &&
                                filter.operator !== "isNotEmpty" && (
                                  <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                                      Search Value
                                    </label>
                                    <Input
                                      type="text"
                                      value={filter.value}
                                      onChange={(e) =>
                                        updateFilter(column.value, {
                                          ...filter,
                                          value: e.target.value,
                                        })
                                      }
                                      placeholder={`Search in ${column.label}...`}
                                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                                    />
                                  </div>
                                )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 p-6 space-y-3 mb-24">
            <Button
              onClick={handleApply}
              className="w-full"
              disabled={localFilters.filter((f) => f.isActive).length === 0}
            >
              Apply Filters
            </Button>
            <Button variant="outline" onClick={handleReset} className="w-full">
              Reset All
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

// Full Page Modal Component
const FullPageNominationView = ({
  nomination,
  onClose,
  allNominations,
  onMoveToNextCategory,
  onUpdateRemarks,
}) => {
  const [remarks, setRemarks] = useState(nomination?.remarks || "");
  const [isRemarksVisible, setIsRemarksVisible] = useState(false);
  const [isPdfLoading, setIsPdfLoading] = useState(true);
  const [hasPdfLoaded, setHasPdfLoaded] = useState(false);
  const [selectedTabId, setSelectedTabId] = useState(nomination?.id || null);

  // Filter nominations by current category
  const categoryNominations = allNominations.filter(
    (n) => n.awardCategory === nomination?.awardCategory
  );

  // Handle tab selection
  const handleTabSelect = (nominationId) => {
    setSelectedTabId(nominationId);
    setIsRemarksVisible(false);
    setRemarks("");
    setIsPdfLoading(true);
    setHasPdfLoaded(false);
  };

  // Get current nomination from selected tab
  const currentNomination = allNominations.find((n) => n.id === selectedTabId);

  const getGoogleDocsViewerUrl = (pdfUrl) => {
    return `https://docs.google.com/gview?url=${encodeURIComponent(
      pdfUrl
    )}&embedded=true`;
  };

  const handlePdfLoad = () => {
    setIsPdfLoading(false);
    setHasPdfLoaded(true);
  };

  const handlePdfError = () => {
    setIsPdfLoading(false);
    setHasPdfLoaded(false);
  };

  const handleSubmitRemarks = () => {
    if (!remarks.trim()) {
      toast.error("Please enter your remarks before submitting.");
      return;
    }

    onUpdateRemarks(selectedTabId, remarks.trim());
    setIsRemarksVisible(false);
    toast.success("Remarks submitted successfully!");
  };

  const handleMoveToNextCategory = () => {
    onMoveToNextCategory(selectedTabId);
    onClose();
  };

  const getCategoryStyles = (awardCategory) => {
    switch (awardCategory) {
      case "All Nominations":
        return {
          bg: "bg-brand-50 dark:bg-brand-900/20",
          border: "border-brand-200 dark:border-brand-800",
          text: "text-brand-800 dark:text-brand-300",
          badge:
            "bg-brand-100 text-brand-800 dark:bg-brand-800 dark:text-brand-100",
        };
      case "Shortlisted Level 1":
        return {
          bg: "bg-blue-50 dark:bg-blue-900/20",
          border: "border-blue-200 dark:border-blue-800",
          text: "text-blue-800 dark:text-blue-300",
          badge:
            "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100",
        };
      case "Shortlisted Level 2":
        return {
          bg: "bg-purple-50 dark:bg-purple-900/20",
          border: "border-purple-200 dark:border-purple-800",
          text: "text-purple-800 dark:text-purple-300",
          badge:
            "bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-100",
        };
      case "Grand Shortlisted":
        return {
          bg: "bg-green-50 dark:bg-green-900/20",
          border: "border-green-200 dark:border-green-800",
          text: "text-green-800 dark:text-green-300",
          badge:
            "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100",
        };
      default:
        return {
          bg: "bg-gray-50 dark:bg-gray-900/20",
          border: "border-gray-200 dark:border-gray-800",
          text: "text-gray-800 dark:text-gray-300",
          badge:
            "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100",
        };
    }
  };

  if (!currentNomination) return null;

  const styles = getCategoryStyles(currentNomination.awardCategory);

  return (
    <div className="">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
            {currentNomination.awardCategory}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            {categoryNominations.length} nominee
            {categoryNominations.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-500 dark:text-gray-300" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row overflow-hidden">
        {/* Left Panel - Nominee List */}
        <div className="lg:w-72 xl:w-80 border-r border-gray-200 dark:border-gray-700 overflow-y-auto flex-shrink-0">
          <div className="p-2">
            <h2 className="font-semibold text-gray-900 dark:text-white mb-3">
              Nominees
            </h2>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {categoryNominations.map((nom) => (
                <button
                  key={nom.id}
                  onClick={() => handleTabSelect(nom.id)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedTabId === nom.id
                      ? "bg-brand-50 dark:bg-brand-900/20 border-2 border-brand-200 dark:border-brand-700"
                      : "hover:bg-gray-50 dark:hover:bg-gray-800 border-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={nom.imageUrl}
                        alt={nom.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 dark:text-white truncate text-sm">
                        {nom.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                        {nom.achievement}
                      </p>
                    </div>
                    {nom.remarks && (
                      <span className="flex-shrink-0 text-xs bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100 px-2 py-1 rounded">
                        Evaluated
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {currentNomination.awardCategory !== "Grand Shortlisted" && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 text-lg">
                  Evaluation
                </h3>

                <div className="space-y-4">
                  {/* Remarks Button */}

                  <div className="flex justify-between gap-2 pr-2">
                    <Button
                      onClick={() => setIsRemarksVisible(true)}
                      disabled={currentNomination.remarks}
                      className="w-full bg-brand-600 hover:bg-brand-700 text-white disabled:bg-gray-400 disabled:cursor-not-allowed py-3"
                    >
                      {currentNomination.remarks
                        ? "Remarks Submitted"
                        : "Add Remarks"}
                    </Button>

                    <Button
                      onClick={handleMoveToNextCategory}
                      disabled={!!currentNomination.remarks}
                      className={`w-full flex items-center justify-center gap-2 ${
                        currentNomination.awardCategory === "All Nominations"
                          ? "bg-blue-600 hover:bg-blue-700"
                          : currentNomination.awardCategory ===
                            "Shortlisted Level 1"
                          ? "bg-purple-600 hover:bg-purple-700"
                          : "bg-green-600 hover:bg-green-700"
                      } ${
                        currentNomination.remarks
                          ? "opacity-50 cursor-not-allowed"
                          : "text-white"
                      } py-3`}
                    >
                      <span>
                        {currentNomination.awardCategory === "All Nominations"
                          ? "Nominate to Shortlisted Level 1"
                          : currentNomination.awardCategory ===
                            "Shortlisted Level 1"
                          ? "Nominate to Shortlisted Level 2"
                          : "Nominate to Grand Shortlisted"}
                      </span>
                    </Button>
                  </div>

                  {currentNomination.remarks && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
                      Evaluation completed - nomination cannot be moved further
                    </p>
                  )}

                  {/* Remarks Form */}
                  {isRemarksVisible && !currentNomination.remarks && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Evaluation Remarks
                        </label>
                        <TextArea
                          value={remarks}
                          onChange={(e) => setRemarks(e.target.value)}
                          placeholder="Enter your evaluation remarks..."
                          className="w-full h-32 px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-brand-500 resize-none"
                        />
                      </div>

                      <div className="flex gap-3 w-44">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => {
                            setIsRemarksVisible(false);
                            setRemarks("");
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="flex-1 w-44"
                          disabled={!remarks.trim()}
                          onClick={handleSubmitRemarks}
                        >
                          Submit
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Show submitted remarks */}
                  {currentNomination.remarks && (
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                        Submitted Remarks:
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {currentNomination.remarks}
                      </p>
                    </div>
                  )}

                  {/* Promotion Button */}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Main Content */}
        <div className="flex-1 overflow-y-auto ">
          <div className="p-4 sm:p-6">
            {/* Nominee Info Header */}
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  {currentNomination.name}
                </h2>
                <div className="flex gap-2">
                  <span className="text-sm font-medium px-3 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                    {currentNomination.category}
                  </span>
                  <span
                    className={`text-sm font-medium px-3 py-1 rounded ${styles.badge}`}
                  >
                    {currentNomination.awardCategory}
                  </span>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                {currentNomination.achievement} •{" "}
                {currentNomination.organization}
              </p>
            </div>

            {/* PDF Viewer */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Nomination Document
                </h3>
                <Button
                  onClick={() =>
                    window.open(currentNomination.pdfUrl, "_blank")
                  }
                  className="flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>
              </div>

              <div className="relative w-full h-[400px] sm:h-[500px] rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 overflow-hidden">
                {isPdfLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-700 z-10">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600 mx-auto mb-3"></div>
                      <p className="text-gray-600 dark:text-gray-300">
                        Loading document...
                      </p>
                    </div>
                  </div>
                )}

                {!isPdfLoading && !hasPdfLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white dark:bg-gray-700 z-10">
                    <div className="text-center p-4">
                      <div className="text-red-500 mb-3">
                        <svg
                          className="w-12 h-12 mx-auto"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 font-medium mb-3">
                        Failed to load PDF
                      </p>
                      <Button
                        onClick={() =>
                          window.open(currentNomination.pdfUrl, "_blank")
                        }
                        className="flex items-center gap-2 mx-auto"
                      >
                        <Download className="w-4 h-4" />
                        Open in New Tab
                      </Button>
                    </div>
                  </div>
                )}

                <iframe
                  src={getGoogleDocsViewerUrl(currentNomination.pdfUrl)}
                  className="w-full h-full"
                  title="PDF Viewer"
                  frameBorder="0"
                  onLoad={handlePdfLoad}
                  onError={handlePdfError}
                />
              </div>
            </div>

            {/* Evaluation Section - Only show for non-Grand Shortlisted */}
          </div>
        </div>
      </div>
    </div>
  );
};

const scdaPage = () => {
  const [nominations, setNominations] = useState(initialNominationData);
  const [isFullPageOpen, setIsFullPageOpen] = useState(false);
  const [selectedNomination, setSelectedNomination] = useState(null);
  const [filterSidebarOpen, setFilterSidebarOpen] = useState(false);
  const [filters, setFilters] = useState([]);
  const [expandedSections, setExpandedSections] = useState({
    allNominations: true,
    shortlistedLevel1: true,
    shortlistedLevel2: true,
    grandShortlisted: true,
  });

  // Apply filters to nominations
  const filteredNominations = useMemo(() => {
    const result = applyFilters(nominations, filters);

    return {
      allNominations: result.filter(
        (nom) => nom.awardCategory === "All Nominations"
      ),
      shortlistedLevel1: result.filter(
        (nom) => nom.awardCategory === "Shortlisted Level 1"
      ),
      shortlistedLevel2: result.filter(
        (nom) => nom.awardCategory === "Shortlisted Level 2"
      ),
      grandShortlisted: result.filter(
        (nom) => nom.awardCategory === "Grand Shortlisted"
      ),
    };
  }, [filters, nominations]);

  // Get counts for each category
  const {
    allNominations,
    shortlistedLevel1,
    shortlistedLevel2,
    grandShortlisted,
  } = filteredNominations;

  const openFullPageView = (nomination) => {
    setSelectedNomination(nomination);
    setIsFullPageOpen(true);
  };

  const closeFullPageView = () => {
    setIsFullPageOpen(false);
    setSelectedNomination(null);
  };

  const updateRemarks = (nominationId, newRemarks) => {
    setNominations((prev) =>
      prev.map((nom) =>
        nom.id === nominationId ? { ...nom, remarks: newRemarks } : nom
      )
    );
  };

  const moveToNextCategory = (nominationId) => {
    setNominations((prevNominations) =>
      prevNominations.map((nom) => {
        if (nom.id === nominationId) {
          if (nom.awardCategory === "All Nominations") {
            return { ...nom, awardCategory: "Shortlisted Level 1" };
          } else if (nom.awardCategory === "Shortlisted Level 1") {
            return { ...nom, awardCategory: "Shortlisted Level 2" };
          } else if (nom.awardCategory === "Shortlisted Level 2") {
            return { ...nom, awardCategory: "Grand Shortlisted" };
          }
          return nom;
        }
        return nom;
      })
    );

    toast.success("Nomination moved successfully!");
  };

  const getCategoryStyles = (awardCategory) => {
    switch (awardCategory) {
      case "All Nominations":
        return {
          bg: "bg-brand-50 dark:bg-brand-900/20",
          border: "border-brand-200 dark:border-brand-800",
          text: "text-brand-800 dark:text-brand-300",
          badge:
            "bg-brand-100 text-brand-800 dark:bg-brand-800 dark:text-brand-100",
        };
      case "Shortlisted Level 1":
        return {
          bg: "bg-blue-50 dark:bg-blue-900/20",
          border: "border-blue-200 dark:border-blue-800",
          text: "text-blue-800 dark:text-blue-300",
          badge:
            "bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100",
        };
      case "Shortlisted Level 2":
        return {
          bg: "bg-purple-50 dark:bg-purple-900/20",
          border: "border-purple-200 dark:border-purple-800",
          text: "text-purple-800 dark:text-purple-300",
          badge:
            "bg-purple-100 text-purple-800 dark:bg-purple-800 dark:text-purple-100",
        };
      case "Grand Shortlisted":
        return {
          bg: "bg-green-50 dark:bg-green-900/20",
          border: "border-green-200 dark:border-green-800",
          text: "text-green-800 dark:text-green-300",
          badge:
            "bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100",
        };
      default:
        return {
          bg: "bg-gray-50 dark:bg-gray-900/20",
          border: "border-gray-200 dark:border-gray-800",
          text: "text-gray-800 dark:text-gray-300",
          badge:
            "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100",
        };
    }
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleApplyFilters = () => {
    // Filters are already applied through the memo
  };

  const hasActiveFilters = filters.filter((f) => f.isActive).length > 0;

  const NominationCard = ({ nomination }) => {
    const styles = getCategoryStyles(nomination.awardCategory);

    return (
      <div
        className={`rounded-lg border-2 ${styles.border} ${styles.bg} p-4 hover:shadow-lg transition-all duration-300`}
      >
        <div className="flex gap-3">
          {/* Image */}
          <div className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden">
            <img
              src={nomination.imageUrl}
              alt={nomination.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {nomination.category}
              </span>
            </div>

            <h3
              className={`font-semibold ${styles.text} text-sm mb-1 truncate`}
            >
              {nomination.name}
            </h3>

            <p className="text-gray-700 dark:text-gray-300 font-medium text-xs mb-1 truncate">
              {nomination.achievement}
            </p>

            <p className="text-gray-600 dark:text-gray-400 text-xs truncate">
              {nomination.organization}
            </p>
          </div>
        </div>

        {/* View Details Button */}
        <div className="flex flex-col gap-2 mt-3">
          <Button
            onClick={() => openFullPageView(nomination)}
            className="w-full flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white dark:border-gray-600 text-xs sm:text-sm py-2"
          >
            <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
            View Details
          </Button>
        </div>
      </div>
    );
  };

  const SectionHeader = ({ title, count, isExpanded, onToggle, category }) => {
    const bgColor =
      category === "allNominations"
        ? "bg-brand-50 dark:bg-brand-900/70 dark:border-brand-700/30"
        : category === "shortlistedLevel1"
        ? "bg-blue-50 dark:bg-blue-900/70 dark:border-blue-700/30"
        : category === "shortlistedLevel2"
        ? "bg-purple-50 dark:bg-purple-900/70 dark:border-purple-700/30"
        : "bg-green-50 dark:bg-green-900/70 dark:border-green-700/30";

    return (
      <div
        className={`p-3 sm:p-4 rounded-md shadow-sm cursor-pointer transition-colors ${bgColor}`}
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-brand-800 dark:text-gray-200 truncate">
              {title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mt-1">
              {count} candidate{count !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="flex items-center gap-2 ml-3">
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0 dark:text-white" />
            ) : (
              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0 dark:text-white" />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      {!isFullPageOpen && !selectedNomination && (
        <div className="mb-3 sm:mb-4 p-4">
          <div className="flex flex-row sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <h1 className="text-md sm:text-xl font-bold text-brand-500 dark:text-white">
              Nomination Progress Report
            </h1>

            {/* Filter Button */}
            <button
              onClick={() => setFilterSidebarOpen(true)}
              className="flex items-center gap-2 px-1 sm:px-4 py-1 border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800 transition-colors text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base w-[120px] sm:w-auto justify-center"
            >
              <Filter className="w-4 h-4" />
              Filters
              {hasActiveFilters && (
                <span className="bg-brand-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {filters.filter((f) => f.isActive).length}
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Four Columns Layout */}
      {!isFullPageOpen && !selectedNomination && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 px-4">
          {/* All Nominations Column */}
          <div className="space-y-3 sm:space-y-4">
            <SectionHeader
              title="All Nominations"
              count={allNominations.length}
              isExpanded={expandedSections.allNominations}
              onToggle={() => toggleSection("allNominations")}
              category="allNominations"
            />
            {expandedSections.allNominations && (
              <div className="space-y-3 sm:space-y-4">
                {allNominations.map((nomination) => (
                  <NominationCard key={nomination.id} nomination={nomination} />
                ))}
                {allNominations.length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400 text-sm">
                    No nominations found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Shortlisted Level 1 Column */}
          <div className="space-y-3 sm:space-y-4">
            <SectionHeader
              title="Shortlisted Level 1"
              count={shortlistedLevel1.length}
              isExpanded={expandedSections.shortlistedLevel1}
              onToggle={() => toggleSection("shortlistedLevel1")}
              category="shortlistedLevel1"
            />
            {expandedSections.shortlistedLevel1 && (
              <div className="space-y-3 sm:space-y-4">
                {shortlistedLevel1.map((nomination) => (
                  <NominationCard key={nomination.id} nomination={nomination} />
                ))}
                {shortlistedLevel1.length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400 text-sm">
                    No nominations found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Shortlisted Level 2 Column */}
          <div className="space-y-3 sm:space-y-4">
            <SectionHeader
              title="Shortlisted Level 2"
              count={shortlistedLevel2.length}
              isExpanded={expandedSections.shortlistedLevel2}
              onToggle={() => toggleSection("shortlistedLevel2")}
              category="shortlistedLevel2"
            />
            {expandedSections.shortlistedLevel2 && (
              <div className="space-y-3 sm:space-y-4">
                {shortlistedLevel2.map((nomination) => (
                  <NominationCard key={nomination.id} nomination={nomination} />
                ))}
                {shortlistedLevel2.length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400 text-sm">
                    No nominations found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Grand Shortlisted Column */}
          <div className="space-y-3 sm:space-y-4">
            <SectionHeader
              title="Grand Shortlisted"
              count={grandShortlisted.length}
              isExpanded={expandedSections.grandShortlisted}
              onToggle={() => toggleSection("grandShortlisted")}
              category="grandShortlisted"
            />
            {expandedSections.grandShortlisted && (
              <div className="space-y-3 sm:space-y-4">
                {grandShortlisted.map((nomination) => (
                  <NominationCard key={nomination.id} nomination={nomination} />
                ))}
                {grandShortlisted.length === 0 && (
                  <div className="text-center py-6 sm:py-8 text-gray-500 dark:text-gray-400 text-sm">
                    No nominations found
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full Page Modal */}
      {isFullPageOpen && selectedNomination && (
        <FullPageNominationView
          nomination={selectedNomination}
          onClose={closeFullPageView}
          allNominations={nominations}
          onUpdateRemarks={updateRemarks}
          onMoveToNextCategory={moveToNextCategory}
        />
      )}

      {/* Filter Sidebar */}
      <FilterSidebar
        isOpen={filterSidebarOpen}
        onClose={() => setFilterSidebarOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
        onApplyFilters={handleApplyFilters}
      />
    </div>
  );
};

export default scdaPage;
