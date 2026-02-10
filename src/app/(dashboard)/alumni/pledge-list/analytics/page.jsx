"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  BarChart,
  ChartArea,
  Info,
  LineChart,
  User,
  UserRound,
  Users,
} from "lucide-react";
import { Tooltip } from "react-tooltip";

// Dynamically import ApexCharts to avoid SSR issues
const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const AnalyticsDashboard = () => {
  const [activeTab, setActiveTab] = useState("myPledges");
  const [activeChart, setActiveChart] = useState("bar");

  // My Reunion Pledges Data
  const myPledgesBarSeries = [
    {
      name: "Fulfilled Amount",
      data: [65, 76, 55, 30, 0],
    },
    {
      name: "Pledged Amount",
      data: [48, 30, 90, 75, 0],
    },
  ];

  const myPledgesLineSeries = [
    {
      name: "Fulfilled Amount",
      data: [44, 76, 38, 92, 0],
    },
    {
      name: "Pledged Amount",
      data: [23, 45, 67, 34, 0],
    },
  ];

  // My Batch Reunion Pledges Data
  const batchPledgesBarSeries = [
    {
      name: "Total Fulfilled",
      data: [55, 85, 45, 105, 0],
    },
    {
      name: "Total Pledged",
      data: [30, 55, 72, 40, 0],
    },
  ];

  const batchPledgesLineSeries = [
    {
      name: "Total Fulfilled",
      data: [55, 85, 45, 105, 0],
    },
    {
      name: "Total Pledged",
      data: [30, 55, 72, 40, 0],
    },
  ];

  // Bar Chart Options
  const barChartOptions = {
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
      fontFamily: "Inter, sans-serif",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "70%",
        borderRadius: 6,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: ["2010", "2015", "2020", "2025", "2030"],
      title: {
        text: "Reunion Year",
        style: {
          fontSize: "14px",
          fontWeight: 600,
          color: "#374151",
        },
      },
      labels: {
        style: {
          colors: "#6b7280",
          fontSize: "12px",
          fontWeight: 500,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: " Amount ($)",
        style: {
          fontSize: "14px",
          fontWeight: 600,
          color: "#374151",
        },
      },
      labels: {
        style: {
          colors: "#6b7280",
          fontSize: "12px",
        },
        formatter: function (val) {
          return "$" + val + "K";
        },
      },
    },
    fill: {
      opacity: 1,
      colors: ["#38E37F", "#C5583F"],
    },
    grid: {
      borderColor: "#f3f4f6",
      strokeDashArray: 4,
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: function (val) {
          return "$" + val + "K";
        },
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontSize: "14px",
      fontWeight: 500,
      itemMargin: {
        horizontal: 16,
        vertical: 8,
      },
      markers: {
        width: 12,
        height: 12,
        radius: 6,
      },
    },
    colors: ["#38E37F", "#C5583F"],
  };

  // Line Chart Options
  const lineChartOptions = {
    chart: {
      type: "line",
      height: 350,
      toolbar: {
        show: false,
      },
      fontFamily: "Inter, sans-serif",
    },
    stroke: {
      curve: "smooth",
      width: 3,
      colors: ["#38E37F", "#C5583F"],
    },
    markers: {
      size: 6,
      colors: ["#38E37F", "#C5583F"],
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: {
        size: 8,
      },
    },
    xaxis: {
      categories: ["2010", "2015", "2020", "2025", "2030"],
      title: {
        text: "Reunion Year",
        style: {
          fontSize: "14px",
          fontWeight: 600,
          color: "#374151",
        },
      },
      labels: {
        style: {
          colors: "#6b7280",
          fontSize: "12px",
          fontWeight: 500,
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      title: {
        text: "Pledge Amount ($)",
        style: {
          fontSize: "14px",
          fontWeight: 600,
          color: "#374151",
        },
      },
      labels: {
        style: {
          colors: "#6b7280",
          fontSize: "12px",
        },
        formatter: function (val) {
          return "$" + val + "K";
        },
      },
    },
    grid: {
      borderColor: "#f3f4f6",
      strokeDashArray: 4,
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: function (val) {
          return "$" + val + "K";
        },
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontSize: "14px",
      fontWeight: 500,
      itemMargin: {
        horizontal: 16,
        vertical: 8,
      },
      markers: {
        width: 12,
        height: 12,
        radius: 6,
      },
    },
    colors: ["#38E37F", "#C5583F"],
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-7 my-5 rounded-xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
      <div className="">
        {/* Main Chart Section */}
        <div className="bg-white dark:bg-gray-800">
          {/* Chart Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <div className="flex gap-2 items-center">
                <ChartArea className="w-6 h-6 text-brand-600" />
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                  {activeTab === "myPledges"
                    ? "Reunion Pledge Analytics"
                    : "Reunion Pledge Analytics"}
                </h2>
                <a id="not-clickable">
                  <Info className="w-4 h-4" />
                </a>
                <Tooltip anchorSelect="#not-clickable">
                  <button className="w-full">
                    View year-wise reunion pledge contributions for yourself and
                    your batch
                  </button>
                </Tooltip>
              </div>
            </div>

            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 p-2 rounded-lg mt-4 md:mt-0">
              <button
                onClick={() => setActiveTab("myPledges")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === "myPledges"
                    ? "bg-brand-500 dark:bg-brand-400 text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
                }`}
              >
                <UserRound className="w-5 h-5" /> My Reunion Pledges
              </button>
              <button
                onClick={() => setActiveTab("batchPledges")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-1.5 ${
                  activeTab === "batchPledges"
                    ? "bg-brand-500 dark:bg-brand-400 text-white shadow-sm"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
                }`}
              >
                <Users className="w-5 h-5" /> Batch Reunion Pledge
              </button>
            </div>
          </div>

          {/* Chart Container */}
          <div className="relative">
            {typeof window !== "undefined" && ReactApexChart && (
              <ReactApexChart
                options={
                  activeChart === "bar" ? barChartOptions : lineChartOptions
                }
                series={
                  activeTab === "myPledges"
                    ? activeChart === "bar"
                      ? myPledgesBarSeries
                      : myPledgesLineSeries
                    : activeChart === "bar"
                      ? batchPledgesBarSeries
                      : batchPledgesLineSeries
                }
                type={activeChart === "bar" ? "bar" : "line"}
                height={350}
              />
            )}
          </div>
        </div>

        {/* Chart Toggle */}
        <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveChart("bar")}
            className={`px-4 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeChart === "bar"
                ? "bg-brand-500 text-white"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <span className="text-sm font-medium flex gap-1.5 items-center justify-center">
              <BarChart className="w-5 h-5" /> Bar Chart
            </span>
          </button>
          <button
            onClick={() => setActiveChart("line")}
            className={`px-4 py-2 rounded-md flex items-center gap-2 transition-colors ${
              activeChart === "line"
                ? "bg-brand-500 text-white"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <span className="text-sm font-medium flex gap-1.5 items-center justify-center">
              <LineChart className="w-5 h-5" /> Line Chart
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
