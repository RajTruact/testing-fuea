"use client";
import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../../../src/components/ui/table";

// Sample data for KPI counts

// Sample data for Table 1 - Proposals
const proposalsData = [
  {
    id: 1,
    proposalName: "AI Research Initiative",
    title: "Advanced Machine Learning Applications",
    proposalConcept: "Proposal",
    company: "3",
    companyName: "ONGC",
    budget: "5,00,000 INR",
    status: "Approved",
  },
  {
    id: 2,
    proposalName: "Renewable Energy Project",
    title: "Solar Power Optimization System",
    proposalConcept: "Prposal",
    company: "2",
    companyName: "BAIL",
    budget: "2,50,000 INR",
    status: "Rejected",
  },
  {
    id: 3,
    proposalName: "Educational Platform",
    title: "Digital Learning Ecosystem",
    proposalConcept: "Concept",
    company: "5",
    companyName: "HAL",
    budget: "4,00,000 INR",
    status: "Pending",
  },
  {
    id: 4,
    proposalName: "Healthcare Mobile App",
    title: "Telemedicine Platform Development",
    proposalConcept: "Proposal",
    company: "6",
    companyName: "HUL",
    budget: "9,00,000 INR",
    status: "Rejected",
  },
  {
    id: 5,
    proposalName: "E-commerce Solution",
    title: "Next-Gen Retail Platform",
    proposalConcept: "Concept",
    company: "1",
    companyName: "Dabur",
    budget: "5,00,000 INR",
    status: "Approved",
  },
];

// Sample data for Table 2 - Company Budgets
const companyBudgetsData = [
  {
    id: 1,
    companyName: "Tech Innovations Ltd",
    status: "Approved",
    budget: "5,00,000 INR",
  },
  {
    id: 2,
    companyName: "Green Energy Corp",
    status: "Rejected",
    budget: "7,50,000 INR",
  },
  {
    id: 3,
    companyName: "EduTech Solutions",
    status: "Approved",
    budget: "3,00,000 INR",
  },
  {
    id: 4,
    companyName: "HealthTech Partners",
    status: "Pending",
    budget: "4,50,000 INR",
  },
  {
    id: 5,
    companyName: "Retail Dynamics Inc",
    status: "Approved",
    budget: "6,00,000 INR",
  },
];
// this is faculty

const KPICard = ({ title, dataKey, period }) => {
  const data = kpiDataByPeriod[dataKey];
  const value = data ? data[period] : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-red-500 to-orange-500"></div>

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-brand-500 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-300">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

const kpiDataByPeriod = {
  ucPendingApprovals: {
    monthly: 0,
    quarterly: 25,
    yearly: 50,
  },
  ucSigned: {
    monthly: 0,
    quarterly: 30,
    yearly: 70,
  },
  pendingImpactReport: {
    monthly: 0,
    quarterly: 40,
    yearly: 65,
  },
  submittedImpactReport: {
    monthly: 0,
    quarterly: 50,
    yearly: 89,
  },
  cnSubmit: {
    monthly: 24,
    quarterly: 48,
    yearly: 96,
  },
  pendingProjectReport: {
    monthly: 18,
    quarterly: 36,
    yearly: 56,
  },
  submittedProjectReport: {
    monthly: 20,
    quarterly: 40,
    yearly: 80,
  },
};
const page = () => {
  const [globalPeriod, setGlobalPeriod] = useState("quarterly");

  const getTotalForPeriod = (period) => {
    return Object.values(kpiDataByPeriod).reduce((total, data) => {
      return total + (data[period] || 0);
    }, 0);
  };
  return (
    <div className="w-full flex flex-col space-y-4 ">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-2xl md:text-2xl font-bold text-brand-500 dark:text-white mb-2">
            Faculty Dashboard
          </h1>
        </div>

        {/* Global Filter Dropdown */}
        <div className="relative inline-block">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              View all metrics as:
            </span>
            <div className="relative">
              <select
                value={globalPeriod}
                onChange={(e) => setGlobalPeriod(e.target.value)}
                className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white text-sm rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                <svg
                  className="fill-current h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Period Indicator */}
      {/* <div className="bg-gradient-to-r from-brand-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white dark:bg-gray-700 rounded-lg shadow">
              <svg
                className="w-5 h-5 text-brand-600 dark:text-brand-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 dark:text-white">
                {globalPeriod.charAt(0).toUpperCase() + globalPeriod.slice(1)}{" "}
                View
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                All metrics displayed for the {globalPeriod} period
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setGlobalPeriod("monthly")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                globalPeriod === "monthly"
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setGlobalPeriod("quarterly")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                globalPeriod === "quarterly"
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Quarterly
            </button>
            <button
              onClick={() => setGlobalPeriod("yearly")}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                globalPeriod === "yearly"
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
      </div> */}

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="UC Pending Approvals"
          dataKey="ucPendingApprovals"
          period={globalPeriod}
        />
        <KPICard title="UC Signed" dataKey="ucSigned" period={globalPeriod} />
        <KPICard
          title="Pending Impact Report"
          dataKey="pendingImpactReport"
          period={globalPeriod}
        />
        <KPICard
          title="Submitted Impact Report"
          dataKey="submittedImpactReport"
          period={globalPeriod}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Concept Note Submitted"
          dataKey="cnSubmit"
          period={globalPeriod}
        />
        <KPICard
          title="Pending Project Report"
          dataKey="pendingProjectReport"
          period={globalPeriod}
        />
        <KPICard
          title="Submitted Project Report"
          dataKey="submittedProjectReport"
          period={globalPeriod}
        />
      </div>

      {/* Table 1 - Proposals */}
      <div className="space-y-4">
        <div className="sm:flex sm:justify-between sm:items-center sm:flex-row gap-2 flex-col flex">
          <h2 className="text-xl font-semibold text-brand-500">
            Concept Note Overview
          </h2>
          <p className=" font-semibold text-brand-600">
            Number of Submissions of Concept Note (5)
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-b border-gray-100 dark:border-white/[0.05] bg-gray-100 dark:bg-gray-800">
                <TableRow>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Concept Note Name
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Title
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Proposal/Concept
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Company
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Company Name
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Budget
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Status
                  </TableCell>
                </TableRow>
              </TableHeader>

              <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                {proposalsData.map((proposal) => (
                  <TableRow
                    key={proposal.id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90 font-medium">
                      {proposal.proposalName}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90">
                      {proposal.title}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90">
                      {proposal.proposalConcept}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90">
                      {proposal.company}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90">
                      {proposal.companyName}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90">
                      {proposal.budget}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          proposal.status === "Approved"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : proposal.status === "Rejected"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        }`}
                      >
                        {proposal.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      {/* Table 2 - Company Budgets */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-brand-500">
          Corporate Submission Overview
        </h2>
        <div className="rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-b border-gray-100 dark:border-white/[0.05] bg-gray-100 dark:bg-gray-800">
                <TableRow>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Company Name
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Approved/Reject
                  </TableCell>
                  <TableCell
                    isHeader
                    className="px-4 py-3 font-medium text-brand-500 text-start text-theme-xs dark:text-gray-400"
                  >
                    Budget
                  </TableCell>
                </TableRow>
              </TableHeader>

              <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                {companyBudgetsData.map((company) => (
                  <TableRow
                    key={company.id}
                    className="hover:bg-gray-50 dark:hover:bg-white/[0.02]"
                  >
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90 font-medium">
                      {company.companyName}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          company.status === "Approved"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : company.status === "Rejected"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        }`}
                      >
                        {company.status}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-start text-theme-sm dark:text-white/90 font-semibold">
                      {company.budget}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
