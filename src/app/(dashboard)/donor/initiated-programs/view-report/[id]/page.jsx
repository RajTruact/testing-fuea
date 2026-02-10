"use client";
import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Eye,
  Download,
  MoveLeft,
  Notebook,
  ChartLine,
  ChartBar,
  GraduationCap,
  ReceiptText,
} from "lucide-react";
import DonationButton from "@/src/components/ui/button/DonationButton";

const programNames = {
  "program-a": "Insight Scholarship",
  "program-b": "Faculty Futures Fund",
  "program-c": "Perspectives: A Lecture Series",
  "program-d": "India Network Foundation Travel Grant",
};

const reportsData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1562788869-4ed32648eb72?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHByb2Zlc3Npb25hbCUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Scholarship Report",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fHByb2Zlc3Npb25hbCUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Quarterly Progress Q1 2024",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 3,
    image:
      "https://plus.unsplash.com/premium_photo-1682433070003-ebc1dff983ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fHByb2Zlc3Npb25hbCUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Beneficiary Success Stories",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1642364861013-2c33f2dcfbcf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fHByb2Zlc3Npb25hbCUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
    title: "Financial Audit Report",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
];

const alumniServices = [
  {
    id: 1,
    name: "Scholarship Report",
    description:
      "Comprehensive report on scholarship disbursement and outcomes with detailed analytics.",
    fee: 1000,
    currency: "$",
    processingTime: "24-48 hours",
    icon: ChartLine,
    title: "Scholarship Report",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 2,
    name: "Quarterly Progress Q1 2024",
    description:
      "Quarterly progress report covering activities and impact assessment for January-March 2024.",
    fee: 500,
    currency: "$",
    processingTime: "24-48 hours",
    icon: ChartBar,
    title: "Quarterly Progress Q1 2024",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 3,
    name: "Beneficiary Success Stories",
    description:
      "Collection of inspiring success stories from program beneficiaries and their achievements.",
    fee: 2000,
    currency: "$",
    processingTime: "3-5 business days",
    icon: GraduationCap,
    title: "Beneficiary Success Stories",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
  {
    id: 4,
    name: "Financial Audit Report",
    description:
      "Annual financial audit report detailing fund utilization and financial compliance.",
    fee: 800,
    currency: "$",
    processingTime: "24-48 hours",
    icon: ReceiptText,
    title: "Financial Audit Report",
    pdfPath:
      "https://publicbucket-development.zohostratus.in/pdf/scholarship-report.pdf",
  },
];

const ProgramReportsPage = () => {
  const params = useParams();
  const programId = params.id;
  const [isPdfViewerOpen, setIsPdfViewerOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [selectedReportTitle, setSelectedReportTitle] = useState("");
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const [hasPdfLoaded, setHasPdfLoaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const router = useRouter();

  const programName = programNames[programId] || "Report";

  const openPdfViewer = async (pdfUrl, reportTitle) => {
    setSelectedPdf(pdfUrl);
    setSelectedReportTitle(reportTitle);
    setIsPdfViewerOpen(true);
    setIsPdfLoading(true);
    setHasPdfLoaded(false);
  };

  const closePdfViewer = () => {
    setIsPdfViewerOpen(false);
    setSelectedPdf("");
    setSelectedReportTitle("");
    setIsPdfLoading(false);
    setHasPdfLoaded(false);
    setIsDownloading(false);
  };

  const handlePdfLoad = () => {
    setIsPdfLoading(false);
    setHasPdfLoaded(true);
  };

  const handlePdfError = () => {
    setIsPdfLoading(false);
    setHasPdfLoaded(false);
  };

  // Enhanced PDF download function
  const handleDownloadPdf = async (pdfUrl, reportTitle) => {
    if (!pdfUrl) return;

    setIsDownloading(true);

    try {
      // Fetch the PDF as a blob
      const response = await fetch(pdfUrl);
      if (!response.ok) {
        throw new Error(`Failed to fetch PDF: ${response.status}`);
      }

      const blob = await response.blob();

      // Create a blob URL
      const blobUrl = URL.createObjectURL(blob);

      // Create download link
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${reportTitle.replace(/\s+/g, "_")}_Report.pdf`;
      link.target = "_blank";

      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up blob URL
      URL.revokeObjectURL(blobUrl);

      console.log("PDF Downloaded Successfully");
    } catch (error) {
      console.error("Download error:", error);
      // Fallback: open in new tab
      window.open(pdfUrl, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closePdfViewer();
    }
  };

  const getGoogleDocsViewerUrl = (pdfUrl) => {
    return `https://docs.google.com/gview?url=${encodeURIComponent(
      pdfUrl,
    )}&embedded=true`;
  };

  return (
    <div className="w-full h-full">
      <div>
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1.5 px-2 py-2.5 bg-white mb-4 rounded-xl border-2 hover:text-brand-500 hover:border-brand-500 transition-all duration-200 font-bold hover:bg-brand-400/20 text-gray-700"
        >
          <MoveLeft className=" h-5 w-5 hover:text-brand-500" />
          Back to Initiated Programs
        </button>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md  p-6 mb-6 text-gray-900 dark:text-gray-100">
        <div className="flex items-center justify-start">
          <Notebook className="w-7 h-7 text-gray-800  dark:text-brand-500  mr-2" />
          <h1 className="sm:text-2xl text-lg font-bold">
            {programName} - Reports
          </h1>
        </div>
        <p className="text-sm mt-2 text-left sm:text-left text-gray-600 dark:text-gray-300 font-bold">
          Detailed reports and analytics for the program
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 bg-white p-8 shadow-xl rounded-xl dark:bg-gray-700">
        {alumniServices.map((service) => {
          const IconComponent = service.icon;
          return (
            <button
              key={service.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-left border border-gray-200 dark:border-gray-700 hover:border-brand-500 dark:hover:border-brand-400 group cursor-pointer transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-2 mb-3 flex-row">
                <IconComponent className="w-7 h-7 text-brand-500" />
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm md:text-base leading-tight  dark:group-hover:text-brand-400 transition-colors duration-300 mb-2">
                  {service.name}
                </h3>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                {service.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-row xs:flex-row gap-2 mt-5">
                <button
                  onClick={() => openPdfViewer(service.pdfPath, service.title)}
                  size="sm"
                  className="flex-1 flex items-center justify-center px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-xs sm:text-sm font-medium"
                >
                  <Eye size={14} className="mr-1 sm:mr-2" />
                  View
                </button>
                <button
                  onClick={() =>
                    handleDownloadPdf(service.pdfPath, service.title)
                  }
                  size="sm"
                  variant="outline"
                  className="flex-1 flex items-center justify-center px-3 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg transition-colors duration-200 text-xs sm:text-sm font-medium"
                  disabled={isDownloading}
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-gray-600 dark:border-gray-300 mr-1 sm:mr-2"></div>
                      <span className="text-xs">Downloading...</span>
                    </>
                  ) : (
                    <>
                      <Download size={14} className="mr-1 sm:mr-2" />
                      Download
                    </>
                  )}
                </button>
              </div>
            </button>
          );
        })}
      </div>

      {/* PDF Viewer Modal */}
      {isPdfViewerOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-999 p-2 sm:p-4"
          onClick={handleBackdropClick}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-6xl sm:h-[90vh] h-[80vh] flex flex-col shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-sm sm:text-xl font-semibold text-brand-800 dark:text-white truncate pr-2">
                {selectedReportTitle} - Document Viewer
              </h3>
              <button
                onClick={closePdfViewer}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors text-gray-500 dark:text-gray-400 flex-shrink-0"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* PDF Viewer with Loading State */}
            <div className="flex-1 p-2 sm:p-4 relative">
              {/* Loading Overlay */}
              {isPdfLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg z-10">
                  <div className="text-center px-4">
                    <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-brand-600 mx-auto mb-3 sm:mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-300 font-medium text-sm sm:text-base">
                      Loading PDF document...
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1 sm:mt-2">
                      This may take a few moments
                    </p>
                    <button
                      onClick={closePdfViewer}
                      className="mt-3 sm:mt-4 px-3 sm:px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium text-xs sm:text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* PDF Error State */}
              {!isPdfLoading && !hasPdfLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700 rounded-lg z-10">
                  <div className="text-center px-4">
                    <svg
                      className="w-10 h-10 sm:w-16 sm:h-16 text-red-500 mx-auto mb-3 sm:mb-4"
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
                    <p className="text-gray-600 dark:text-gray-300 font-medium mb-2 text-sm sm:text-base">
                      Failed to load PDF
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mb-4">
                      The document could not be loaded. Please try downloading
                      it instead.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                      <button
                        onClick={() =>
                          handleDownloadPdf(selectedPdf, selectedReportTitle)
                        }
                        disabled={isDownloading}
                        className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isDownloading ? (
                          <>
                            <div className="animate-spin rounded-full h-3 w-3 sm:h-4 border-b-2 border-white mr-2"></div>
                            Downloading...
                          </>
                        ) : (
                          <>
                            <Download size={14} className="mr-2" />
                            Download PDF
                          </>
                        )}
                      </button>
                      <button
                        onClick={closePdfViewer}
                        className="flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium text-xs sm:text-sm"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* PDF Viewer */}
              {selectedPdf && (
                <iframe
                  src={getGoogleDocsViewerUrl(selectedPdf)}
                  className={`w-full h-full rounded-lg border border-gray-200 dark:border-gray-700 ${
                    isPdfLoading ? "opacity-0" : "opacity-100"
                  } transition-opacity duration-300`}
                  title="PDF Viewer"
                  frameBorder="0"
                  onLoad={handlePdfLoad}
                  onError={handlePdfError}
                />
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 sm:p-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
                {isPdfLoading ? (
                  <span className="flex items-center justify-center sm:justify-start">
                    <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-brand-600 mr-2"></div>
                    Loading document...
                  </span>
                ) : hasPdfLoaded ? (
                  `Viewing: ${selectedReportTitle}`
                ) : (
                  "Ready to view"
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:space-x-3">
                <button
                  onClick={() =>
                    handleDownloadPdf(selectedPdf, selectedReportTitle)
                  }
                  disabled={isPdfLoading || isDownloading}
                  className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium text-xs sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download size={16} className="mr-2" />
                      Download PDF
                    </>
                  )}
                </button>
                {/* <button
                  onClick={closePdfViewer}
                  className="flex items-center justify-center px-4 py-2 sm:px-6 sm:py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium text-xs sm:text-sm"
                >
                  Close
                </button> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgramReportsPage;
