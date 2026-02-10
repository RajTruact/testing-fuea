// "use client";
// import React from "react";
// import { useRole } from "@/src/context/RoleProviderContext";
// import Image from "next/image";
// import { CalendarCheck, GlobeIcon, HistoryIcon, Hotel, HotelIcon, PlaneIcon, Plus, TrophyIcon, UserRoundPen } from "lucide-react";

// const Page = () => {
//   const { role } = useRole();

//   return (
//     <div className="mb-5">
//       {/* Main Profile Dashboard Content */}
//       <div className="mb-6">
//         {(role === "alumni" ||
//           role === "donor" ||
//           role === "donoralumni" ||
//           role === "evaluation" ||
//           role === "moderator" ||
//           role === "usdms") && (
//           <>
//             <section className="relative w-full mb-12 overflow-hidden rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.2)]">
//               <div className="relative h-[520px]">
//                 <video
//                   className="h-full w-full object-cover"
//                   autoPlay
//                   loop
//                   muted
//                   playsInline
//                   preload="metadata"
//                 >
//                   <source src="https://publicbucket-development.zohostratus.in/Videos/video.mp4" type="video/mp4"/>
//                   Your browser does not support the video tag.
//                 </video>

//                 {/* Overlay */}
//                 <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white md:px-16
//                   bg-[linear-gradient(135deg,rgba(176,75,52,0.85)_0%,rgba(176,75,52,0.7)_30%,rgba(0,0,0,0.5)_100%)]
//                 ">
//                   <h1 className="mb-5 text-3xl font-extrabold leading-tight drop-shadow-md md:text-5xl">
//                     Welcome to IITK Alumni Portal
//                   </h1>

//                   <p className="max-w-3xl text-lg opacity-90 md:text-xl">
//                     Reconnect, Engage, and Contribute to the Legacy of Excellence
//                   </p>
//                 </div>
//               </div>
//             </section>

//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md mb-6 text-gray-900 dark:text-gray-100">
//               <div className="flex min-h-[450px] flex-col md:flex-row">

//               {/* Image Side */}
//               <div className="flex w-full flex-col items-center justify-center rounded-xl p-10 md:w-[40%]">
//                 <div className="relative mx-auto w-full max-w-[320px] text-center">
//                   <Image
//                     src="https://alumnidonorportal.vercel.app/pages/Prof.%20Amey.JPG.jpeg"
//                     alt="Prof. Amey Karkare"
//                     width={320}
//                     height={400}
//                     className="rounded-xl object-cover"
//                     priority
//                   />

//                   <h3 className="mt-4 text-lg font-bold">
//                     Prof. Amey Karkare
//                   </h3>
//                   <p className="text-sm text-brand-600 dark:text-brand-500">
//                     Dean of Resources & Alumni, IIT Kanpur
//                   </p>
//                 </div>
//               </div>

//               {/* Message Side */}
//               <div className="flex flex-1 flex-col justify-center p-8 md:p-12">
//                 <div className="mb-6">
//                   <h2 className="text-2xl font-bold">
//                     A word from the Dean
//                   </h2>
//                 </div>

//                 <div className="rounded-xl border-l-4 border-brand-600 dark:border-brand-500 bg-gray-25 dark:bg-gray-700 p-6 text-[1.1rem] leading-relaxed">
//                   The DoRA office plays a vital role in IIT Kanpur's success. It bridges
//                   the gap between the institute and its alumni, fostering strong
//                   connections. The mission is two-fold: to strengthen these bonds and
//                   secure resources to fuel the institute's long-term goals. To
//                   professionalize alumni engagement, the institute established the
//                   IITK Development Foundation (IITK DF) in 2020, led by CEO Mr. Kapil
//                   Kaul. An extended arm of the DoRA office, IITK DF's team works with
//                   alumni, corporations, and philanthropists to raise funds.
//                   <br />
//                   <br />
//                   We look forward to your feedback and suggestions.
//                 </div>
//               </div>
//             </div>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 text-gray-900 dark:text-gray-100">
//               <h2 className="relative mb-5 text-center font-bold text-2xl
//                 after:content-[''] after:absolute after:-bottom-[5px] after:left-1/2 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-brand-600 dark:after:bg-brand-500 after:rounded-[2px]"
//               >Global IITK Alumni Network</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 lg:grid-cols-3 gap-4 md:gap-6">
//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <GlobeIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></GlobeIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xl font-bold text-gray-900 dark:text-gray-100">47,800</span>
//                     <span><Plus className="h-4 w-4 font-bold text-brand-600 dark:text-brand-500"></Plus></span>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">TOTAL ALUMNI WORLDWIDE</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <GlobeIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></GlobeIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xl font-bold text-gray-900 dark:text-gray-100">36,700</span>
//                     <span><Plus className="h-4 w-4 font-bold text-brand-600 dark:text-brand-500"></Plus></span>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">INDIAN ALUMNI</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <GlobeIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></GlobeIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xl font-bold text-gray-900 dark:text-gray-100">6,100</span>
//                     <span><Plus className="h-4 w-4 font-bold text-brand-600 dark:text-brand-500"></Plus></span>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">USA ALUMNI</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <PlaneIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></PlaneIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xl font-bold text-gray-900 dark:text-gray-100">4,900</span>
//                     <span><Plus className="h-4 w-4 font-bold text-brand-600 dark:text-brand-500"></Plus></span>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">OTHER COUNTRIES</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <TrophyIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></TrophyIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <span className="text-xl font-bold text-gray-900 dark:text-gray-100">200</span>
//                     <span><Plus className="h-4 w-4 font-bold text-brand-600 dark:text-brand-500"></Plus></span>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">DISTINGUISHED ALUMNI AWARDEES</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6 text-gray-900 dark:text-gray-100">
//               <h2 className="relative mb-5 text-center font-bold text-2xl
//                 after:content-[''] after:absolute after:-bottom-[5px] after:left-1/2 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-brand-600 dark:after:bg-brand-500 after:rounded-[2px]"
//               >Quick Links</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3 gap-4 md:gap-6">
//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <UserRoundPen className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></UserRoundPen>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">Update Your Profile</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <HistoryIcon className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></HistoryIcon>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">Donation History</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <CalendarCheck className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></CalendarCheck>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">Event Registration</p>
//                   </div>
//                 </div>

//                 <div className="bg-gray-25 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 p-4 md:p-5 hover:shadow-lg transition-all duration-300 flex flex-col h-full hover:border-brand-400 dark:hover:border-brand-500 hover:shadow-brand-500/10">
//                   <div className="flex items-center justify-center mb-2">
//                     <div className="p-2 border  rounded-xl bg-brand-200/35">
//                       <Hotel className="h-8 w-8 fill-brand-600 dark:fill-brand-500 text-gray-25 dark:text-gray-100"></Hotel>
//                     </div>
//                   </div>
//                   <div className="flex items-center justify-center mb-2">
//                     <p className="text-md font-semibold text-gray-600 dark:text-gray-300">VH Booking</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="rounded-lg shadow-md p-6 mb-6 text-gray-900 dark:text-gray-100">
//               <div
//                 className="relative mb-12 flex flex-wrap items-center justify-between gap-5 overflow-hidden
//                 rounded-2xl px-8 py-6
//                 bg-[linear-gradient(135deg,rgba(176,75,52,0.97),rgba(176,75,52,0.9))]
//                 shadow-[0_10px_30px_rgba(176,75,52,0.2)]"
//               >
//                 {/* Content */}
//                 <div className="relative z-10">
//                   <h3 className="mb-2 text-[1.4rem] font-bold text-white">
//                     Talk to us
//                   </h3>
//                   <p className="max-w-[500px] text-[0.95rem] leading-relaxed text-white/90">
//                     We would love to know your thoughts
//                   </p>
//                 </div>

//                 {/* CTA Button */}
//                 <button
//                   id="shareFeedbackBtn"
//                   className="relative z-10 inline-flex items-center justify-center whitespace-nowrap
//                   rounded-full bg-gray-100 dark:bg-gray-600 bg px-7 py-3 text-[0.95rem] font-bold
//                   text-gray-900 dark:text-gray-100
//                   shadow-[0_5px_15px_rgba(0,0,0,0.15)]
//                   transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
//                 >
//                   Leave us a Message
//                 </button>
//               </div>
//             </div>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Page;

"use client";
import React, { useEffect } from "react";
import { useRole } from "@/src/context/RoleProviderContext";
import { useRouter } from "next/navigation";

const Page = () => {
  const { role } = useRole();
  const router = useRouter();

  useEffect(() => {
    // Redirect based on role
    switch (role) {
      case "donor":
        router.push("/donor/dashboard");
        break;
      case "alumni":
        router.push("/alumni/dashboard");
        break;
      case "donoralumni":
        router.push("/donor-alumni/dashboard");
        break;

      case "moderator":
        router.push("/moderator/nominations/skda");
        break;
      case "evaluation":
        router.push("/evaluation/nominations/skda");
        break;
      case "faculty":
        router.push("/faculty/dashboard");
        break;
      case "usdms":
        router.push("/us-dms/portal");
        break;
      case "superadmin":
        router.push("/superadmin/dashboard");
        break;
      default:
        router.push("/login");
        break;
    }
  }, [role, router]);

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 backdrop-blur-sm z-[9999] flex flex-col items-center justify-center">
      {/* Animated Loader */}
      <div className="relative mb-8">
        {/* Outer Ring */}
        <div className="animate-spin rounded-full h-24 w-24 border-[6px] border-gray-200 dark:border-gray-700"></div>
        {/* Inner Ring */}
        <div className="animate-spin rounded-full h-20 w-20 border-[6px] border-brand-500 border-t-transparent absolute inset-0 m-auto"></div>
        {/* Center Dot */}
        <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 animate-pulse"></div>
      </div>

      {/* Content */}
      <div className="text-center max-w-md px-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">
          One moment please...
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          We're redirecting you to your personalized dashboard
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6 overflow-hidden">
          <div className="bg-gradient-to-r from-brand-500 to-brand-600 h-full rounded-full animate-[progress_2s_ease-in-out_infinite]"></div>
        </div>

        <style jsx>{`
          @keyframes progress {
            0% {
              width: 0%;
            }
            50% {
              width: 70%;
            }
            100% {
              width: 100%;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default Page;
