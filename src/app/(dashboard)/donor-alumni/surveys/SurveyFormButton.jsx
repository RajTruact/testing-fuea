"use client";
import Button from "@/src/components/ui/button/Button";
import DonationButton from "@/src/components/ui/button/DonationButton";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Star, ChevronDown, ChevronUp, Calendar1Icon } from "lucide-react";
import { FaMapMarker, FaUserFriends } from "react-icons/fa";

const SurveyForm = () => {
  const router = useRouter();
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  const nominationButtons = [
    {
      name: "Expression of interest and Save Date",
      text: "Submit your expression of interest to receive updates about the 76th reunion and save the date in your calendar.",
      path: "/donor-alumni/surveys/expression-interest-save-date",
    },
    {
      name: "Pre Registration Report",
      text: "View the pre-registration status and reports for the 76th reunion event.",
      path: "/donor-alumni/surveys/pre-registration-report",
    },
    {
      name: "Registration Form Report",
      text: "Access the registration form and view detailed reports of alumni registrations.",
      path: "/donor-alumni/surveys/registration-form-report",
    },
    {
      name: "Travel Details of Registration",
      text: "Submit and view travel details for registered alumni attending the 76th reunion.",
      path: "/donor-alumni/surveys/travel-detail-registration",
    },
  ];

  const handleRedirect = (path) => {
    router.push(path);
  };

  const toggleAccordion = () => {
    setIsAccordionOpen(!isAccordionOpen);
  };

  // return (
  //   <div className="bg-gray-50 dark:bg-gray-900 mb-10">
  //     <div className="mx-auto">
  //       {/* <div className="mb-6">
  //         <h1 className="sm:text-xl text-lg font-bold text-brand-500 dark:text-brand-400 mb-2">
  //           Survey & Reunion Center
  //         </h1>
  //         <p className="text-gray-600 dark:text-gray-400 text-sm">
  //           Access various survey and reunion management tools
  //         </p>
  //       </div> */}

  //       {/* 76th Reunion Box - Accordion on mobile */}
  //       <div className="rounded-xl p-8 mb-10 shadow-lg border-l-4 border-brand-500" 
  //       style={{
  //         backgroundColor: 'var(--card-bg)',
  //         boxShadow: '0 5px 20px rgba(176, 75, 52, 0.1)'
  //       }}>
  //         {/* 76th Reunion Heading - Clickable on mobile */}
  //         <div 
  //           className="mb-6 text-left border-b border-gray-200 dark:border-gray-600 pb-4 cursor-pointer md:cursor-auto"
  //           onClick={toggleAccordion}
  //         >
  //           <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
  //             <div className="flex-1">
  //               <div className="flex items-center justify-between md:justify-start gap-2">
  //                 <div className="flex items-center gap-2">
  //                   <Star className="w-6 h-6 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                   <h2 className="sm:text-xl text-lg font-bold text-brand-600 dark:text-brand-400 sm:text-left">
  //                     76th Reunion
  //                   </h2>
  //                 </div>
  //                 {/* Mobile-only chevron icons */}
  //                 <div className="md:hidden">
  //                   {isAccordionOpen ? (
  //                     <ChevronUp className="w-5 h-5 text-brand-600 dark:text-white" />
  //                   ) : (
  //                     <ChevronDown className="w-5 h-5 text-brand-600 dark:text-white" />
  //                   )}
  //                 </div>
  //               </div>
  //               <p className="text-gray-600 dark:text-gray-600 text-md mt-2 text-left sm:text-left">
  //                 Manage 76th reunion activities and registrations
  //               </p>
                
  //               {/* Mobile & Tablet: Calendar, Batch, Location - Below the description */}
  //               <div className="flex flex-col sm:flex-row gap-3 mt-4 md:hidden">
  //                 <div className="flex items-center gap-1">
  //                   <Calendar1Icon className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                   <span className="text-sm">Oct 15-18, 2026</span>
  //                 </div>
  //                 <div className="flex items-center gap-1">
  //                   <FaUserFriends className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                   <span className="text-sm">Batch of 1950</span>
  //                 </div>
  //                 <div className="flex items-center gap-1">
  //                   <FaMapMarker className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                   <span className="text-sm">IIT Kanpur Campus</span>
  //                 </div>
  //               </div>
  //             </div>
              
  //             {/* Desktop: Calendar, Batch, Location - On the right side */}
  //             <div className="hidden md:flex items-center justify-end gap-4">
  //               <div className="flex items-center gap-1">
  //                 <Calendar1Icon className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                 <span>Oct 15-18, 2026</span>
  //               </div>
  //               <div className="flex items-center gap-1">
  //                 <FaUserFriends className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                 <span>Batch of 1950</span>
  //               </div>
  //               <div className="flex items-center gap-1">
  //                 <FaMapMarker className="w-5 h-5 text-brand-600 fill-brand-600 dark:text-brand-400 dark:fill-brand-600"/>
  //                 <span>IIT Kanpur Campus</span>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* 4 Buttons Grid - Animated on mobile */}
  //         <div className={`
  //           grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4
  //           transition-all duration-300 ease-in-out overflow-hidden
  //           md:grid
  //           ${isAccordionOpen ? 'max-h-[650px] opacity-100' : 'max-h-0 opacity-0 md:max-h-[500px] md:opacity-100'}
  //         `}>
  //           {nominationButtons.map((button, index) => (
  //             <div
  //               key={index}
  //               className="bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 hover:shadow-md transition-all duration-300 flex flex-col h-full hover:border-brand-300 dark:hover:border-brand-500"
  //             >
  //               <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 text-start leading-tight min-h-[40px] flex items-center justify-start">
  //                 {button.name}
  //               </h3>

  //               <p className="text-sm font-normal text-gray-600 dark:text-white mb-4 text-start leading-tight min-h-[40px] flex items-center justify-start">
  //                 {button.text}
  //               </p>

  //               <div className="mt-auto">
  //                 <DonationButton
  //                   onClick={() => handleRedirect(button.path)}
  //                   className="w-full bg-brand-500 hover:bg-brand-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm"
  //                 >
  //                   View Form
  //                 </DonationButton>
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
  return (
    <div className="bg-white dark:bg-gray-800 mb-10 text-gray-900 dark:text-gray-100">
      <div className="mx-auto">
        {/* 76th Reunion Box */}
        <div 
          className="rounded-xl p-6 md:p-8 mb-10 shadow-lg border-l-4 border-brand-500"
          style={{
            backgroundColor: 'var(--card-bg)',
            boxShadow: '0 5px 20px rgba(176, 75, 52, 0.1)'
          }}
        >
          {/* 76th Reunion Heading */}
          <div className="mb-6 text-left border-b border-gray-200 dark:border-gray-600 pb-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-7 h-7 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                  <h2 className="sm:text-2xl text-md font-bold text-brand-600 dark:text-brand-500">
                    76th Reunion
                  </h2>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
                  Manage 76th reunion activities and registrations
                </p>
                
                {/* Mobile & Tablet: Calendar, Batch, Location */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4 md:hidden">
                  <div className="flex items-center gap-1">
                    <Calendar1Icon className="w-4 h-4 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                    <span>Oct 15-18, 2026</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaUserFriends className="w-4 h-4 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                    <span>Batch of 1950</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaMapMarker className="w-4 h-4 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                    <span>IIT Kanpur Campus</span>
                  </div>
                </div>
              </div>
              
              {/* Desktop: Calendar, Batch, Location */}
              <div className="hidden md:flex items-center justify-end gap-6">
                <div className="flex items-center gap-2">
                  <Calendar1Icon className="w-6 h-6 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                  <span className="text-md">Oct 15-18, 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaUserFriends className="w-6 h-6 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                  <span className="text-md">Batch of 1950</span>
                </div>
                <div className="flex items-center gap-2">
                  <FaMapMarker className="w-6 h-6 text-brand-600 fill-brand-600 dark:text-brand-500 dark:fill-brand-500"/>
                  <span className="text-md">IIT Kanpur Campus</span>
                </div>
              </div>
            </div>
          </div>

          {/* All Buttons Grid - Always Visible */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-4 md:gap-6">
            {nominationButtons.map((button, index) => (
              <div
                key={index}
                className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10"
              >
                <div className="mb-3">
                  <h3 className="text-base md:text-lg font-semibold text-gray-800 dark:text-white mb-2 text-start leading-tight">
                    {button.name}
                  </h3>
                  <p className="text-xs md:text-sm font-normal text-gray-600 dark:text-gray-300 text-start leading-relaxed">
                    {button.text}
                  </p>
                </div>

                <div className="mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
                  <DonationButton
                    onClick={() => handleRedirect(button.path)}
                    className="w-full bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dar:hover:bg-brand-600  text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm"
                  >
                    View Form
                  </DonationButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyForm;