import React from "react";
import {
  UserCircle,
  History,
  Calendar,
  Home,
  ChevronRight,
  ChartBarBig,
  Notebook,
  HeartHandshake,
} from "lucide-react";
import { useRouter } from "next/navigation";

const QuickLinks = () => {
  const router = useRouter();

  const links = [
    {
      id: 1,
      title: "Update Your Profile",
      icon: UserCircle,
      description: "Keep your information current",
      color: "bg-brand-100/20",
      iconColor: "text-brand-600 dark:text-brand-400",
      // borderColor: "hover:border-blue-300 dark:hover:border-blue-600",
      path: "/donor-alumni/profile",
    },
    {
      id: 2,
      title: "Donation History",
      icon: HeartHandshake,
      description: "Track and manage your contributions",
      color: "bg-brand-100/20",
      iconColor: "text-brand-600 dark:text-brand-400",
      // borderColor: "hover:border-green-300 dark:hover:border-green-600",
      path: "/donor-alumni/donation-history",
    },
    {
      id: 3,
      title: "Event Registration",
      icon: Calendar,
      description: "Register for upcoming donor-alumni events",
      color: "bg-brand-100/20",
      iconColor: "text-brand-600 dark:text-brand-400",
      // borderColor: "hover:border-purple-300 dark:hover:border-purple-600",
      path: "/donor-alumni/surveys",
    },
    {
      id: 4,
      title: "VH Booking",
      icon: Home,
      description: "Book visitor hostel accommodation",
      color: "bg-brand-100/20",
      iconColor: "text-brand-600 dark:text-brand-400",
      // borderColor: "hover:border-orange-300 dark:hover:border-orange-600",
      path: "/donor-alumni/volunteer-mentorship-opportunity",
    },
  ];

  const handleLinkClick = (path) => {
    router.push(path);
  };

  return (
    <section className="px-8 py-12 bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-5 lg:mb-6">
          <h2 className="text-xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4 inline-block relative">
            Quick Links
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-brand-400 to-brand-600 rounded-full"></span>
          </h2>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.path)}
                className="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
              >
                {/* Background Color on Hover */}
                <div
                  className={`absolute inset-0  opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>

                {/* Content */}
                <div className="relative p-6 flex flex-col items-center text-center">
                  {/* Icon Container */}
                  <div
                    className={`mb-4 p-3 rounded-lg ${link.color} bg-opacity-50 group-hover:bg-opacity-100 transition-all duration-300`}
                  >
                    <Icon className={`w-8 h-8 ${link.iconColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {link.title}
                  </h3>
                </div>

                {/* Hover Border Effect */}
                <div
                  className={`absolute inset-0 border-2 border-transparent rounded-xl group-hover:${link.borderColor} transition-all duration-300`}
                ></div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
