"use client";
import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  BadgePercent,
  Captions,
  ShieldCheckIcon,
  X,
  Clock,
  GraduationCap,
} from "lucide-react";
import { PiCertificateFill, PiCertificateDuotone } from "react-icons/pi";
import { SiSemanticscholar } from "react-icons/si";
import { MdOutlineIntegrationInstructions } from "react-icons/md";
import PdfViewer from "./PdfViewer";

const Page = () => {
  const [isPdfViewerOpen, setIsPdfViewerOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [pdfLoadState, setPdfLoadState] = useState("idle");
  const [isDownloading, setIsDownloading] = useState(false);

  // Services data
  const alumniServices = [
    {
      id: 1,
      name: "Apply for Transcripts",
      description:
        "Official academic transcripts with institute seal and signature for higher education and employment.",
      fee: 1000,
      currency: "$",
      processingTime: "24-48 hours",
      icon: Captions,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/issue-transcript.pdf",
    },
    {
      id: 2,
      name: "Apply for Bonafide Certificate",
      description:
        "Official certificate confirming student status or alumni verification.",
      fee: 500,
      currency: "$",
      processingTime: "24-48 hours",
      icon: PiCertificateFill,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/bonafide-certificate.pdf",
    },
    {
      id: 3,
      name: "Apply for Duplicate Degree",
      description:
        "Replacement of lost or damaged original degree certificate.",
      fee: 2000,
      currency: "$",
      processingTime: "3-5 business days",
      icon: SiSemanticscholar,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/duplication-degree.pdf",
    },
    {
      id: 4,
      name: "Apply for Migration Certificate",
      description:
        "Certificate for transferring to another educational institution.",
      fee: 800,
      currency: "$",
      processingTime: "24-48 hours",
      icon: PiCertificateDuotone,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/issue-migration.pdf",
    },
    {
      id: 5,
      name: "Apply for CPI to Percentage Conversion",
      description:
        "Official conversion of Cumulative Performance Index to percentage.",
      fee: 300,
      currency: "$",
      processingTime: "24 hours",
      icon: BadgePercent,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/cpi-conversion.pdf",
    },
    {
      id: 6,
      name: "Apply for Medium of instruction (MOI) Cert",
      description: "Certificate confirming medium of instruction during study.",
      fee: 400,
      currency: "$",
      processingTime: "24-48 hours",
      icon: MdOutlineIntegrationInstructions,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/medium-of-instruction.pdf",
    },
    {
      id: 7,
      name: "Apply for Degree Verification",
      description:
        "Official verification of degree authenticity for employers.",
      fee: 600,
      currency: "$",
      processingTime: "24-48 hours",
      icon: ShieldCheckIcon,
      pdfUrl:
        "https://publicbucket-development.zohostratus.in/pdf/verification-degree.pdf",
    },
  ];

  const openPdfViewer = (pdfUrl, serviceName) => {
    setSelectedPdf(pdfUrl);
    setSelectedService(serviceName);
    setIsPdfViewerOpen(true);
    setPdfLoadState("loading");
  };

  const closePdfViewer = () => {
    setIsPdfViewerOpen(false);
    setSelectedPdf("");
    setSelectedService("");
    setPdfLoadState("idle");
  };

  const handleDownloadPdf = async () => {
    if (!selectedPdf) return;

    setIsDownloading(true);

    try {
      // Fetch the PDF as a blob
      const response = await fetch(selectedPdf);
      if (!response.ok) {
        throw new Error(`Failed to fetch PDF: ${response.status}`);
      }

      const blob = await response.blob();

      // Create a blob URL
      const blobUrl = URL.createObjectURL(blob);

      // Create download link
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${selectedService.replace(/\s+/g, "_")}.pdf`;
      link.target = "_blank";

      // Append to body, click, and remove
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up blob URL
      URL.revokeObjectURL(blobUrl);

      toast.success("PDF Downloaded Successfully");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download PDF. Opening in new tab instead.");

      // Fallback: open in new tab
      window.open(selectedPdf, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePdfLoad = () => {
    setPdfLoadState("loaded");
  };

  const handlePdfError = () => {
    setPdfLoadState("error");
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900">
      <div className="">
        {/* Header */}
        <div className="flex mb-8 dark:bg-gray-800 items-center space-x-4 p-6 rounded-lg bg-white shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] border-t-4 border-t-brand-500">
          <div className="w-12 h-12 bg-brand-500/10 dark:bg-brand-400/20 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          </div>
          <h1 className="text-lg md:text-3xl font-bold text-gray-800 dark:text-white/90">
            Document Services
          </h1>
        </div>

        {/* Services Grid - Keep original styling */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {alumniServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => openPdfViewer(service.pdfUrl, service.name)}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 text-left border border-gray-200 dark:border-gray-700 hover:border-brand-500 dark:hover:border-brand-400 group cursor-pointer transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 bg-brand-500 dark:bg-brand-900 rounded-lg flex items-center justify-center group-hover:bg-brand-600 dark:group-hover:bg-brand-700 transition-colors duration-300 group-hover:scale-110">
                    <IconComponent className="w-5 h-5 text-white/90" />
                  </div>
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>

                <h3 className="font-semibold text-gray-800 dark:text-white text-sm md:text-base leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-300 mb-2">
                  {service.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm">
                  {service.description}
                </p>
              </button>
            );
          })}
        </div>
        {/* PDF Viewer Modal */}
        <PdfViewer
          isOpen={isPdfViewerOpen}
          selectedPdf={selectedPdf}
          title={selectedService}
          loadState={pdfLoadState}
          onClose={closePdfViewer}
          onDownload={handleDownloadPdf}
          onLoad={handlePdfLoad}
          onError={handlePdfError}
          isDownloading={isDownloading}
        />
      </div>
    </div>
  );
};

export default Page;
