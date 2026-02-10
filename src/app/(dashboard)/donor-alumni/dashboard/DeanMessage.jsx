// components/DeanMessage.tsx
import React from "react";
import Image from "next/image";

const DeanMessage = () => {
  return (
    <section className="bg-white shadow-xl px-4 sm:px-6 md:px-12 lg:px-20 py-6 sm:py-8 md:py-10 rounded-2xl dark:bg-gray-800">
      <div className="">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 lg:gap-24 items-start lg:items-center">
          {/* Image Section with Hover Effects */}
          <div className="w-full lg:w-2/6 flex flex-col items-center lg:items-start">
            <div className="relative group w-full max-w-sm lg:max-w-none">
              {/* Main Image Container */}
              <div className="relative mx-auto w-full max-w-[360px] text-center hover:-translate-y-1 transition-all duration-150 ease-in cursor-pointer">
                {/* Image */}
                <div className="relative aspect-square w-full rounded-2xl">
                  <Image
                    src="https://alumnidonorportal.vercel.app/pages/Prof.%20Amey.JPG.jpeg"
                    alt="Prof. Amey Karkare - Dean of Resources & Alumni, IIT Kanpur"
                    fill
                    className="object-cover rounded-2xl"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 50vw, 40vw"
                    priority
                  />
                </div>

                {/* Gradient Overlay on Hover */}
                {/* <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div> */}

                {/* Shine Effect on Hover */}
                {/* <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div> */}
              </div>
            </div>

            {/* Dean Signature */}
            <div className="pt-4 sm:pt-6 w-full text-center lg:text-left">
              <p className="text-lg sm:text-xl lg:text-xl font-bold text-gray-900 dark:text-white/90 text-center">
                Prof. Amey Karkare
              </p>
              <p className="text-brand-500 text-base sm:text-md mt-1 font-bold dark:text-brand-400 text-center">
                Dean of Resources & Alumni, IIT Kanpur
              </p>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-4/6 mt-4 lg:mt-0">
            <div className="space-y-4 sm:space-y-6">
              {/* Title */}
              <div className="inline-block">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-700 relative mb-4 sm:mb-5 dark:text-white">
                  A word from the Dean
                </h2>
              </div>

              {/* Message Content */}
              <div className="space-y-4 text-base sm:text-lg lg:text-[17px] text-gray-700 bg-[#FDF9F9] dark:bg-gray-700 dark:text-white p-4 sm:p-6 border-l-4 border-brand-500 dark:border-brand-400 rounded-2xl">
                <p className="leading-relaxed sm:leading-loose font-semibold text-gray-600 dark:text-white">
                  The DoRA office plays a vital role in IIT Kanpur's success. It
                  bridges the gap between the institute and its alumni,
                  fostering strong connections. The mission is two-fold: to
                  strengthen these bonds and secure resources to fuel the
                  institute's long-term goals. To professionalize alumni
                  engagement, the institute established the IITK Development
                  Foundation (IITK DF) in 2020, led by CEO Mr. Kapil Kaul. An
                  extended arm of the DoRA office, IITK DF's team works with
                  alumni, corporations, and philanthropists to raise funds. We
                  look forward to your feedback and suggestions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeanMessage;
