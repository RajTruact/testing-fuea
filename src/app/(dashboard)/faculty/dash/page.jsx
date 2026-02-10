"use client";

import {
  GraduationCap,
  Medal,
  Presentation,
  Activity,
  MonitorCog,
} from "lucide-react";
import React from "react";
import dynamic from "next/dynamic";

// Dynamically import ApexCharts to avoid SSR issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const Page = () => {
  const engagementDomains = [
    "Education",
    "Sustainability",
    "Health Care",
    "Skill Development",
    "Research",
    "Infrastructure",
    "Community Welfare",
    "Cyber Security",
    "Quantum Technologies",
    "MedTech",
    "Artificial Intelligence",
    "UAVs",
    "Semi Conductor",
  ];

  // Top Faculty Chart Options (Horizontal)
  const topFacultyOptions = {
    series: [
      {
        data: [272, 222, 163, 124, 117],
      },
    ],
    chart: {
      type: "bar",
      height: 350,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },
    plotOptions: {
      bar: {
        barHeight: "70%",
        distributed: true,
        horizontal: true,
        borderRadius: 4,
        dataLabels: {
          position: "bottom",
        },
      },
    },
    colors: ["#AF4A31", "#E67E22", "#F1C40F", "#27AE60", "#3498DB"],
    dataLabels: {
      enabled: true,
      textAnchor: "start",
      style: {
        colors: ["#fff"],
        fontSize: "12px",
        fontWeight: "bold",
      },
      formatter: function (val, opt) {
        return opt.w.globals.labels[opt.dataPointIndex] + ": " + val;
      },
      offsetX: 10,
      dropShadow: {
        enabled: true,
        top: 1,
        left: 1,
        blur: 1,
        opacity: 0.45,
      },
    },
    stroke: {
      width: 1,
      colors: ["#fff"],
    },
    xaxis: {
      categories: [
        " Dr. Sarah Chen",
        " Prof. James Wilson",
        " Dr. Maria Garcia",
        " Prof. Robert Kim",
        " Dr. Lisa Taylor",
      ],
      labels: {
        show: false, // Hide x-axis labels since we have data labels inside bars
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        show: false, // Hide y-axis labels
      },
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
      padding: {
        top: -20,
        right: 10,
        bottom: 0,
        left: 0,
      },
    },
    tooltip: {
      enabled: true,
      theme: "light",
      x: {
        show: false,
      },
      y: {
        title: {
          formatter: function (seriesName) {
            return "Publications";
          },
        },
        formatter: function (val) {
          return val + " publications";
        },
      },
    },
    // Optional title and subtitle
    title: {
      text: "",
      align: "center",
      floating: false,
      style: {
        fontSize: "16px",
        fontWeight: "bold",
        color: "#374151",
        paddingLeft: "10px",
      },
    },
    subtitle: {
      text: "",
      align: "center",
      style: {
        fontSize: "12px",
        color: "#6B7280",
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 300,
          },
          dataLabels: {
            style: {
              fontSize: "10px",
            },
          },
          plotOptions: {
            bar: {
              barHeight: "60%",
            },
          },
        },
      },
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 250,
          },
          dataLabels: {
            style: {
              fontSize: "9px",
            },
            offsetX: 5,
          },
          plotOptions: {
            bar: {
              barHeight: "50%",
            },
          },
        },
      },
    ],
  };

  // Top Department Chart Options (Vertical)
  const topDepartmentOptions = {
    series: [
      {
        name: "Publications",
        data: [312, 289, 234, 198, 176],
      },
    ],
    chart: {
      type: "bar",
      height: 900,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },
    plotOptions: {
      bar: {
        borderRadius: 4,
        columnWidth: "40%",
        distributed: true,
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val) {
        return val;
      },
      offsetY: -10,
      style: {
        fontSize: "14px",
        fontWeight: "bold",
        colors: ["#374151"],
      },
    },
    colors: ["#10B981", "#3B82F6", "#8B5CF6", "#F59E0B", "#EF4444"],
    xaxis: {
      categories: [
        ["Computer", "Science"],
        "Engineering",
        "Medicine",
        "Business",
        "Law",
      ],
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "13px",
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
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
      },
    },
    grid: {
      borderColor: "#E5E7EB",
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: false,
        },
      },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: function (val) {
          return val + " publications";
        },
      },
    },
  };

  // Pie Chart Options
  const pieChartOptions = {
    series: [44, 55, 13],
    chart: {
      type: "pie",
      height: 350,
      width: "100%",
      toolbar: {
        show: false,
      },
    },
    labels: ["Concept Note", "Events", "MOU"],
    colors: ["#3B82F6", "#10B981", "#F59E0B"],
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "13px",
      fontFamily: "Inter, sans-serif",
      fontWeight: 400,
      labels: {
        colors: "#6B7280",
      },
      itemMargin: {
        horizontal: 10,
        vertical: 5,
      },
    },
    responsive: [
      {
        breakpoint: 640,
        options: {
          chart: {
            height: 300,
          },
          legend: {
            position: "bottom",
            fontSize: "12px",
          },
        },
      },
    ],
    dataLabels: {
      enabled: true,
      style: {
        fontSize: "13px",
        fontWeight: "bold",
        colors: ["#fff"],
      },
      dropShadow: {
        enabled: true,
        blur: 3,
        opacity: 0.5,
      },
    },
  };

  const domainActivity = {
    series: [
      {
        name: "Activity Count",
        data: [312, 400, 450, 500, 550, 600, 650],
      },
    ],
    chart: {
      type: "bar",
      height: 380,
      toolbar: {
        show: false,
      },
      background: "transparent",
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        horizontal: true,
        distributed: true,
        barHeight: "80%",
        isFunnel: true,
      },
    },
    colors: [
      // Gradient from primary color to lighter shades
      "#d33b15", // Primary - darkest
      "#a33f28",
      "#9e3a26",
      "#b8462f",
      "#df4628",
      "#e06e51",
      "#a02d0d",
    ],
    dataLabels: {
      enabled: true,
      formatter: function (val, opt) {
        // Show domain name and value
        return opt.w.globals.labels[opt.dataPointIndex];
      },
      style: {
        fontSize: "13px",
        colors: ["#fff"],
      },
      background: {
        enabled: true,
        foreColor: "#000",
        padding: 7,
        borderRadius: 2,
        borderWidth: 1,
        borderColor: "#fff",
        opacity: 0.9,
        dropShadow: {
          enabled: false,
          top: 1,
          left: 1,
          blur: 1,
          color: "#000",
          opacity: 0.45,
        },
      },
      dropShadow: {
        enabled: true,
      },
    },
    stroke: {
      show: true,
      width: 0,
      colors: ["#fff"],
    },
    xaxis: {
      categories: [
        "Education",
        "Sustainability",
        "Health Care",
        "Skill Development",
        "Research",
        "Infrastructure",
        "Community Welfare",
      ],
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        show: false,
      },
    },
    grid: {
      borderColor: "transparent",
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: false,
        },
      },
    },
    tooltip: {
      shared: false,
      intersect: true,
      x: {
        show: false,
      },
      y: {
        formatter: function (val, { series, seriesIndex, dataPointIndex, w }) {
          const categories = [
            "Education",
            "Sustainability",
            "Health Care",
            "Skill Development",
            "Research",
            "Infrastructure",
            "Community Welfare",
          ];
          return `<div style="padding: 5px">
          <strong>${categories[dataPointIndex]}</strong><br/>
          <span style="color: ${w.config.colors[dataPointIndex]}">●</span> ${val} activities
        </div>`;
        },
      },
      marker: {
        show: false,
      },
    },
    legend: {
      show: false,
    },
    title: {
      text: "Domain Activity Distribution",
      align: "center",
      margin: 10,
      offsetX: 0,
      offsetY: 0,
      floating: false,
      style: {
        fontSize: "18px",
        fontWeight: "bold",
        fontFamily: "Inter, sans-serif",
        color: "#374151",
      },
    },
    subtitle: {
      text: "Funnel visualization of engagement across domains",
      align: "center",
      margin: 10,
      offsetX: 0,
      offsetY: 30,
      floating: false,
      style: {
        fontSize: "12px",
        fontFamily: "Inter, sans-serif",
        color: "#6B7280",
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 320,
          },
          title: {
            style: {
              fontSize: "16px",
            },
          },
          subtitle: {
            style: {
              fontSize: "11px",
            },
          },
        },
      },
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 280,
          },
          title: {
            style: {
              fontSize: "14px",
            },
          },
          subtitle: {
            style: {
              fontSize: "10px",
            },
          },
          dataLabels: {
            style: {
              fontSize: "10px",
            },
          },
        },
      },
    ],
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#16181D] dark:to-[#1A1D24] ">
      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
        {/* Total Faculty Card */}
        <div className=" bg-gradient-to-r from-brand-500 to-brand-300 dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-100 dark:bg-blue-900/20 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>

          <div className="relative">
            <p className="text-xl font-bold text-white/90 uppercase tracking-widest mb-3">
              Faculty Count
            </p>
            <p className="text-3xl font-black text-white mb-2">5</p>
          </div>
        </div>

        {/* Total Departments Card */}
        <div className="bg-gradient-to-r from-yellow-500 to-amber-500 dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-100 dark:bg-blue-900/20 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>

          <div className="relative">
            <p className="text-xl font-bold text-white/80 uppercase tracking-widest mb-3">
              Total Departments
            </p>
            <p className="text-3xl font-black text-white mb-2">5</p>
          </div>
        </div>

        {/* Engagement Domains Card */}
        <div className="md:col-span-1 bg-gradient-to-r from-amber-400 to-yellow-500 dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-100 dark:bg-amber-900/20 rounded-full opacity-50 group-hover:opacity-70 transition-opacity"></div>

          <p className="text-xl font-bold text-white/90 uppercase tracking-widest mb-3">
            Engagement Domains
          </p>

          <div className="grid grid-cols-2 gap-3 max-h-[60px] overflow-y-auto no-scrollbar pr-2">
            {engagementDomains.map((domain, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-gradient-to-r from-amber-200 to-gray-100 dark:from-gray-800 dark:to-gray-900 hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-900/20 dark:hover:to-blue-800/20 rounded-lg p-3 transition-all duration-300 hover:shadow-sm border border-gray-200 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-700">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate">
                      {domain}
                    </span>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-400 dark:to-blue-500 h-1.5 rounded-full transition-all duration-500"
                        style={{ width: `${Math.random() * 30 + 70}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-4">
        {/* Top 5 Faculty Chart */}
        <div className="bg-gradient-to-r from-blue-200 to-cyan-200 dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className="p-2 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg">
              <Medal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Top 5 Faculty
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                Based on research publications (Last Year)
              </p>
            </div>
          </div>

          <div className="relative ">
            {typeof window !== "undefined" && (
              <Chart
                options={topFacultyOptions}
                series={topFacultyOptions.series}
                type="bar"
                height={350}
                width="100%"
              />
            )}
          </div>
        </div>

        {/* Top 5 Department Chart */}
        <div className="bg-gradient-to-r from-violet-200 to-pink-200 dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
              <Presentation className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Top 5 Departments
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                Based on research publications (Last Year)
              </p>
            </div>
          </div>

          <div className="relative">
            {typeof window !== "undefined" && (
              <Chart
                options={topDepartmentOptions}
                series={topDepartmentOptions.series}
                type="bar"
                height={300}
                width="100%"
              />
            )}
          </div>
        </div>
      </div>

      {/* Pie Chart Section */}
      <div className="grid lg:grid-cols-2 grid-cols-1 gap-2 mb-1">
        <div className="bg-gradient-to-r from-teal-300 to-yellow-200 dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Faculty Activity Distribution
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-xs">
                Breakdown of faculty activities across departments
              </p>
            </div>
          </div>

          <div className="max-w-md mx-auto">
            {typeof window !== "undefined" && (
              <Chart
                options={pieChartOptions}
                series={pieChartOptions.series}
                type="pie"
                height={350}
                width="100%"
              />
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total activities tracked:{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  177
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-r from-indigo-300 to-cyan-200 dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <div className="p-2 bg-gradient-to-r from-red-500 to-red-600 rounded-lg">
              <MonitorCog className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                DOMAIN WISE ACTIVITY
              </h2>
            </div>
          </div>

          <div className="relative">
            {typeof window !== "undefined" && (
              <Chart
                options={domainActivity}
                series={domainActivity.series}
                type="bar"
                height={280}
                width="100%"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
