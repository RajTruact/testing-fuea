"use client";
import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";
import { useRouter } from "next/navigation";
import {
  CalendarCheck,
  Check,
  HandHeart,
  Handshake,
  Plus,
  Trash2,
} from "lucide-react";
import Button from "@/src/components/ui/button/Button";
import AnalyticsDashboard from "./analytics/page";
import DonationButton from "@/src/components/ui/button/DonationButton";

const Page = () => {
  // Dummy data for the pledge report
  const dummyPledgeData = [
    {
      id: 1,
      pledgeAmount: 5000,
      reunionYear: "2010",
      reunionType: "5th Reunion",
      currency: "USD",
      date: "2024-01-15",
      isDummy: true, // Flag to identify dummy data
      status: "completed",
      isContributed: true,
    },
    {
      id: 2,
      pledgeAmount: 3000,
      reunionYear: "2015",
      reunionType: "10th Reunion",
      currency: "EUR",
      date: "2024-01-16",
      isDummy: true,
      status: "completed",
      isContributed: true,
    },
    {
      id: 3,
      pledgeAmount: 7500,
      reunionYear: "2020",
      reunionType: "15th Reunion",
      currency: "USD",
      date: "2024-01-17",
      isDummy: true,
      status: "completed",
      isContributed: true,
    },
    {
      id: 4,
      pledgeAmount: 2500,
      reunionYear: "2025",
      reunionType: "20th Reunion",
      currency: "GBP",
      date: "2024-01-18",
      isDummy: true,
      status: "Pending",
      isContributed: false,
    },
  ];

  const [userPledgeData, setUserPledgeData] = useState([]);
  const router = useRouter();

  // Load user pledge data from localStorage on component mount
  useEffect(() => {
    loadUserPledgeData();
  }, []);

  const loadUserPledgeData = () => {
    try {
      const savedPledges = JSON.parse(
        localStorage.getItem("pledgeData") || "[]",
      );
      setUserPledgeData(savedPledges);
      console.log("Loaded user pledge data:", savedPledges);
    } catch (error) {
      console.error("Error loading user pledge data:", error);
      setUserPledgeData([]);
    }
  };

  // Combine dummy data and user data
  const allPledgeData = [...userPledgeData, ...dummyPledgeData];

  const handleAddPledge = () => {
    router.push("/donor-alumni/pledge-list/pledge-form");
  };

  const handleDeleteUserPledge = (id) => {
    try {
      const updatedPledges = userPledgeData.filter(
        (pledge) => pledge.id !== id,
      );
      localStorage.setItem("pledgeData", JSON.stringify(updatedPledges));
      setUserPledgeData(updatedPledges);
      console.log("Deleted user pledge with ID:", id);
    } catch (error) {
      console.error("Error deleting user pledge:", error);
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (error) {
      return dateString;
    }
  };

  // Format amount with currency
  const formatAmount = (amount, currency) => {
    if (!amount) return "N/A";
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum)) return "N/A";

    return `${amountNum.toLocaleString()} ${currency || ""}`.trim();
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <div className=" mb-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-5 rounded-xl dark:bg-gray-800 bg-white">
          <div className="flex items-center gap-3">
            <Handshake className="w-8 h-8 text-[#B04B34]" />
            <h1 className="text-2xl md:text2xl font-bold text-gray-800 dark:text-white">
              Alumni Pledge
            </h1>
          </div>
          <p className="mt-5 dark:text-white/90 text-gray-800">
            View and manage all your reunion pledge to IIT Kanpur. Track
            commitments made during different reunions and their fulfillment
            status.
          </p>
        </div>
      </div>

      <div className="mb-4">
        <div className=" mb-6 shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-5 rounded-xl dark:bg-gray-800 bg-white">
          <div className="flex justify-between mb-2.5">
            <div className="flex items-center gap-3">
              <CalendarCheck className="w-5 h-5 dark:text-white/90" />
              <h1 className="text-[16px] md:tex-[16px] font-bold text-gray-800 dark:text-white">
                Reunion Pledge Summary
              </h1>
            </div>
            <div className="badge bg-[#FBF6F5] px-4 py-1.5 rounded-3xl text-brand-500 font-bold">
              <h2>Class of 2005</h2>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 grid-cols-1 gap-3">
            <div className="totalReunionAttended bg-[#FBF6F5]  dark:bg-gray-700 w-full rounded-xl p-4">
              <h5 className="text-gray-600 dark:text-brand-300 font-semibold">
                Total Reunions Attended
              </h5>

              <p className=" font-bold dark:text-white/80">4</p>
            </div>
            <div className="totalPledgeAmount bg-[#FBF6F5]  dark:bg-gray-700 w-full rounded-xl p-4">
              <h5 className="text-gray-600 dark:text-brand-300 font-semibold">
                Total Pledged Amount
              </h5>

              <p className=" font-bold dark:text-white/80">$28,700</p>
            </div>
            <div className="totalFulfilledAmount bg-[#FBF6F5]  dark:bg-gray-700 w-full rounded-xl p-4">
              <h5 className="text-gray-600 dark:text-brand-300 font-semibold">
                Total Fulfilled Amount
              </h5>

              <p className=" font-bold dark:text-white/80">$25,900</p>
            </div>
          </div>
        </div>
      </div>

      {/* Header with Back Button */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03] shadow-sm">
        <div className="flex items-center justify-between bg-brand-500 p-5">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white/90">
                Your Reunion Pledge History
              </h1>
            </div>
          </div>
        </div>
        <div className="max-w-full overflow-x-auto">
          <div className="min-w-full">
            <Table>
              {/* Table Header */}
              <TableHeader className="bg-gray-50 dark:bg-gray-800/50 border-b-2 border-brand-500">
                <TableRow>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Reunion Year
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Reunion Type
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Currency
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Pledge Amount
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Date
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Status
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-4 text-xs sm:text-sm font-bold uppercase text-gray-700 dark:text-gray-300 text-center whitespace-nowrap"
                  >
                    Action
                  </TableCell>
                </TableRow>
              </TableHeader>

              {/* Table Body */}
              <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                {allPledgeData.map((pledge) => (
                  <TableRow
                    key={pledge.id}
                    className={`hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors ${
                      pledge.isDummy ? "bg-gray-50/50 dark:bg-gray-800/30" : ""
                    }`}
                  >
                    <TableCell className="px-4 py-3 text-center font-bold whitespace-nowrap text-sm sm:text-base  text-brand-600 dark:text-brand-400">
                      {pledge.reunionYear}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center font-bold whitespace-nowrap text-sm sm:text-base text-gray-600 dark:text-gray-300">
                      {pledge.reunionType}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center font-bold whitespace-nowrap text-sm sm:text-base text-gray-600 dark:text-gray-300">
                      {pledge.currency}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center font-bold whitespace-nowrap text-sm sm:text-base text-gray-600 dark:text-gray-300">
                      {new Intl.NumberFormat("en-US", {
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0,
                      }).format(pledge.pledgeAmount)}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center font-semibold whitespace-nowrap text-sm sm:text-base text-gray-600 dark:text-gray-300">
                      {formatDate(pledge.date)}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-2  text-xs font-bold ${
                          pledge.status === "completed"
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
                            : pledge.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
                              : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                        }`}
                      >
                        {pledge.status}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center whitespace-nowrap">
                      {!pledge.isContributed ? (
                        <DonationButton
                          onClick={handleAddPledge}
                          className="px-3 py-1.5 text-sm"
                        >
                          <HandHeart className="w-4 h-4 mr-1" />
                          Contribute Now
                        </DonationButton>
                      ) : (
                        <>
                          <span className="text-sm bg-gray-300 p-3 rounded-md dark:text-white/90 dark:bg-gray-600 text-gray-800 font-bold">
                            Contributed
                          </span>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <AnalyticsDashboard />
    </div>
  );
};

export default Page;
