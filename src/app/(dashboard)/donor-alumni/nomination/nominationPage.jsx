"use client";
import Button from "@/src/components/ui/button/Button";
import Input from "@/src/components/ui/input/InputField";
import Label from "@/src/components/ui/input/Label";
import { useRouter } from "next/navigation";
import { useState } from "react";
// for Draft Nomnination Icon
import { Award, CheckCircle, Clock, NotepadTextDashed } from "lucide-react";
// for view nomination Icons
import { Eye } from "lucide-react";
// view submit nomination\
import { Send } from "lucide-react";
// share nomination icon
import { Share2 } from "lucide-react";
// for nominate candidate icon
import { Plus } from "lucide-react";
import Badge from "@/src/components/ui/badge";
import DonationButton from "@/src/components/ui/button/DonationButton";

const NominationPage = () => {
  const router = useRouter();
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [currentButtonIndex, setCurrentButtonIndex] = useState(null);
  const [emailData, setEmailData] = useState({ name: "", email: "" });
  const [sentButtons, setSentButtons] = useState(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Award data based on the image
  const awardData = [
    {
      name: "Distinguished Alumni Award",
      acronym: "DAA",
      description:
        "The highest honor conferred upon alumni who have attained exceptional distinction in their professional fields and brought honor to IIT Kanpur through outstanding achievements.",
      draftCount: 3,
      submitCount: 2,
      finalCount: 4,
      path: "/donor-alumni/nomination/daa-nomination",
      color: "bg-[#fff]",
      textColor: "text-[#B04B34]",
    },
    {
      name: "Distinguished Services Award",
      acronym: "DSA",
      description:
        "Honors alumni who have made significant contributions to IIT Kanpur through sustained service, philanthropy, or leadership roles that have substantially benefited the institute.",
      draftCount: 1,
      submitCount: 2,
      finalCount: 1,
      path: "/donor-alumni/nomination/dsa-nomination",
      color: "bg-[#fff]",
      textColor: "text-[#B04B34]",
    },
    {
      name: "Young Alumni Award",
      acronym: "YAA",
      description:
        "Recognizes alumni under 35 years who have demonstrated exceptional professional achievement, leadership, and service to society. Celebrates early-career excellence and innovation.",
      draftCount: 2,
      submitCount: 1,
      finalCount: 3,
      path: "/donor-alumni/nomination/yaa-nomination",
      color: "bg-[#fff]",
      textColor: "text-[#B04B34]",
    },
    {
      name: "Sri Krishna Dev Award",
      acronym: "SKDA",
      description:
        "Awarded to alumni who have demonstrated exceptional courage, integrity, and commitment to ethical values in public life. Honors the legacy of Satyendra K. Dubey (Civil 1994).",
      draftCount: 1,
      submitCount: 1,
      finalCount: 1,
      path: "/donor-alumni/nomination/skda-nomination",
      color: "bg-[#fff]",
      textColor: "text-[#B04B34]",
    },
  ];

  const handleRedirect = (path) => {
    router.push(path);
  };

  const handleSendToSomeone = (index) => {
    setCurrentButtonIndex(index);
    setShowConfirmationModal(true);
  };

  const handleConfirmation = (confirmed) => {
    setShowConfirmationModal(false);
    if (confirmed) {
      setShowEmailModal(true);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Add to sent buttons
    setSentButtons((prev) => new Set([...prev, currentButtonIndex]));

    // Show success toast (you can use your preferred toast library)
    console.log("Link sent successfully!");

    // Reset and close
    setEmailData({ name: "", email: "" });
    setShowEmailModal(false);
    setIsSubmitting(false);
    setCurrentButtonIndex(null);
  };

  const handleEmailChange = (e) => {
    setEmailData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const isButtonDisabled = (index) => sentButtons.has(index);

  const renderNominationStatus = (draft, submitted, final) => {
    const items = [];

    // Add draft status
    if (draft > 0) {
      items.push({
        type: "Draft",
        count: draft,
        icon: <NotepadTextDashed className="w-5 h-5" />,
      });
    }

    // Add submitted status
    if (submitted > 0) {
      items.push({
        type: "Submitted",
        count: submitted,
        icon: <Share2 className="w-5 h-5" />,
      });
    }

    // Add final status
    if (final > 0) {
      items.push({
        type: "Final",
        count: final,
        icon: <Plus className="w-5 h-5" />,
      });
    }

    // If no nominations
    if (items.length === 0) {
      items.push({
        type: "No nominations",
        count: null,
        icon: <FileText className="w-5 h-5" />,
      });
    }

    return items.map((item, index) => (
      <div key={index} className=" rounded-lg bg-[#F8F9FA] py-1 px-2">
        {/* Icon with background */}
        <div className=" flex flex-row">
          <div
            className={`p-1.5 rounded-md flex justify-center gap-2  ${item.color}`}
          >
            {item.icon}

            {/* Text */}
            <span className="text-sm font-medium text-gray-700 dark:text-gray-800">
              {item.type}
              {item.count !== null && (
                <span className={`font-bold ml-1 ${item.color}`}>
                  ({item.count})
                </span>
              )}
            </span>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-700 min-h-screen ">
      {/* Awards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {awardData.map((award, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            {/* Award Header */}
            <div
              className={`${award.color} dark:bg-gray-800 px-6 py-4 border-b-2`}
            >
              <div className=" flex justify-center flex-col">
                <h3 className="text-xl font-bold text-brand-500 dark:text-white text-center mb-3">
                  {award.name}
                </h3>
                <p
                  className={`text-lg font-bold text-center ${award.textColor}`}
                >
                  <span className=" py-2 px-4 rounded-3xl bg-brand-100">
                    {award.acronym}
                  </span>
                </p>
              </div>
            </div>

            {/* Award Content */}
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {award.description}
              </p>

              {/* Nomination Status */}
              <div className="mb-4 border-b-2 pb-5">
                <h4 className="font-semibold text-gray-600 dark:text-gray-300 mb-3">
                  NOMINATION STATUS
                </h4>
                <div className="space-y-2 flex gap-2.5">
                  {renderNominationStatus(
                    award.draftCount,
                    award.submitCount,
                    award.icon,
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <DonationButton
                  onClick={() => handleRedirect(award.path)}
                  className="w-full bg-[#0B63A3] hover:bg-[#0A4D8C] text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Nominate Candidate
                </DonationButton>

                {/* Nominated Candidate Section */}
                <div className="pt-6 border-t border-gray-100 dark:border-gray-700">
                  <div className="space-y-4">
                    {/* Nominated Candidate 1 */}
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                      <div className="flex flex-wrap gap-3">
                        {award.draftCount > 0 && (
                          <DonationButton
                            onClick={() =>
                              handleRedirect(`${award.path}?view=draft`)
                            }
                            variant="outline"
                            className="flex-1 min-w-[120px] text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <NotepadTextDashed className="w-4 h-4 mr-2" />
                            View Draft
                          </DonationButton>
                        )}
                        {award.finalCount > 0 && (
                          <DonationButton
                            onClick={() =>
                              handleRedirect(`${award.path}?view=final`)
                            }
                            variant="outline"
                            className="flex-1 min-w-[120px] text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Final
                          </DonationButton>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-3 mt-3">
                        {/* <DonationButton
                          onClick={() => handleRedirect(award.path)}
                          className="flex-1 min-w-[140px] bg-[#0B63A3] hover:bg-[#0A4D8C] text-white"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Submit Nomination
                        </DonationButton> */}
                        <DonationButton
                          onClick={() => handleRedirect(award.path)}
                          variant="outline"
                          className={`flex-1 min-w-[140px]`}
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Submit Nomination
                        </DonationButton>

                        <DonationButton
                          onClick={() => handleSendToSomeone(index)}
                          disabled={isButtonDisabled(index)}
                          variant="outline"
                          className={`flex-1 min-w-[140px] ${isButtonDisabled(index) ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          <Share2 className="w-4 h-4 mr-2" />
                          {isButtonDisabled(index)
                            ? "Link Sent"
                            : "Share / Send Nomination"}
                        </DonationButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Confirmation Modal */}
      {showConfirmationModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-99 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Send External Link
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Do you want to send external link to someone?
            </p>
            <div className="flex gap-4 justify-end">
              <Button
                onClick={() => handleConfirmation(false)}
                variant="outline"
                className="px-4 py-2 text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-600"
              >
                No
              </Button>
              <Button
                onClick={() => handleConfirmation(true)}
                className="px-4 py-2 bg-[#0B63A3] hover:bg-[#0A4D8C] text-white"
              >
                Yes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Email Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-99 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
              Send Nomination Link
            </h3>
            <form onSubmit={handleEmailSubmit}>
              <div className="mb-4">
                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name
                </Label>
                <Input
                  type="text"
                  name="name"
                  value={emailData.name}
                  onChange={handleEmailChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B63A3] dark:bg-gray-700 dark:text-white"
                  placeholder="Enter recipient's name"
                />
              </div>
              <div className="mb-6">
                <Label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email
                </Label>
                <Input
                  type="email"
                  name="email"
                  value={emailData.email}
                  onChange={handleEmailChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B63A3] dark:bg-gray-700 dark:text-white"
                  placeholder="Enter recipient's email"
                />
              </div>
              <div className="flex gap-4 justify-end">
                <Button
                  type="button"
                  onClick={() => setShowEmailModal(false)}
                  variant="outline"
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 border-gray-300 dark:border-gray-600"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-[#0B63A3] hover:bg-[#0A4D8C] text-white disabled:opacity-50"
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NominationPage;
