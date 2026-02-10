"use client";
import React from "react";
import VideoHero from "./Hero";
import DeanMessage from "./DeanMessage";
import GlobalAlumniNetwork from "./AlumniNetwork";
import QuickLinks from "./QuickLinks";
import FeedbackComponent from "./Feedback";
// import { useRole } from "@/src/context/RoleProviderContext";

const Page = () => {
  // const { role } = useRole();

  return (
    <div className="my-0">
      <VideoHero/>
      <div className="mb-8"></div>
      <DeanMessage/>
      {/* <div className="mb-8"></div>
      <GlobalAlumniNetwork/> */}
      <div className="mb-8"></div>
      <QuickLinks/>
      <div className="mb-8"></div>
      <FeedbackComponent/>
    </div>
  );
};

export default Page;
