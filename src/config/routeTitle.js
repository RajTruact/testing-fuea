// utils/routeTitles.js
export const getRouteTitle = (pathname) => {
  const routeTitles = {
    // Donor-Alumni routes
    "/donor-alumni/dashboard": "Dashboard",
    "/donor-alumni/surveys": "Reunion & Surveys",
    "/donor-alumni/events": "Events Time Management",
    "/donor-alumni/nomination": "Award Nominations",
    "/donor-alumni/giving-back": "Giving Back",
    "/donor-alumni/pledge-list": "Pledge List",
    "/donor-alumni/donation-history": "Donation History",
    "/donor-alumni/initiated-programs": "Programs",
    "/donor-alumni/initiated-projects": "Projects",
    "/donor-alumni/volunteer-mentorship-opportunity": "VH Booking",
    "/donor-alumni/our-services": "Alumni Services",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-a":
      "Initiated Programs",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-b":
      "Initiated Programs",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-c":
      "Initiated Programs",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-d":
      "Initiated Programs",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-a":
      "Recipients",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-b":
      "Recipients",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-c":
      "Recipients",
    "/donor-alumni/initiated-programs/view-beneficiaries-details/program-d":
      "Recipients",
    "/donor-alumni/initiated-programs/view-report/program-a": "Reports",
    "/donor-alumni/initiated-programs/view-report/program-b": "Reports",
    "/donor-alumni/initiated-programs/view-report/program-c": "Reports",
    "/donor-alumni/initiated-programs/view-report/program-d": "Reports",
    "/donor-alumni/initiated-programs/view-frl/program-a":
      "Fund Release Letters",
    "/donor-alumni/initiated-programs/view-frl/program-b":
      "Fund Release Letters",
    "/donor-alumni/initiated-programs/view-frl/program-c":
      "Fund Release Letters",
    "/donor-alumni/initiated-programs/view-frl/program-d":
      "Fund Release Letters",
    "/donor-alumni/initiated-programs/view-uc/program-d":
      "Utilization Certificates",
    "/donor-alumni/initiated-projects/view-beneficiaries-details/program-a":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-beneficiaries-details/program-b":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-beneficiaries-details/program-c":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-beneficiaries-details/program-d":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-report/program-a":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-report/program-b":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-report/program-c":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-report/program-d":
      "Initiated Project",
    "/donor-alumni/initiated-projects/view-frl/program-a": "Initiated Project",
    "/donor-alumni/initiated-projects/view-frl/program-b": "Initiated Project",
    "/donor-alumni/initiated-projects/view-frl/program-c": "Initiated Project",
    "/donor-alumni/initiated-projects/view-frl/program-d": "Initiated Project",
    "/donor-alumni/initiated-projects/view-uc/program-a": "Initiated Project",
    "/donor-alumni/initiated-projects/view-uc/program-b": "Initiated Project",
    "/donor-alumni/initiated-projects/view-uc/program-c": "Initiated Project",
    "/donor-alumni/initiated-projects/view-uc/program-d": "Initiated Project",

    // Donor routes
    "/donor/dashboard": "Dashboard",
    "/donor/giving-back": "Giving Back",
    "/donor/donation-history": "My Contributions",
    "/donor/initiated-programs": "Initiated Programs",
    "/donor/initiated-projects": "Initiated Projects",
    "/donor/campus-news": "Noticeboard",
    "/donor/events": "Events Time Management",
    "/donor/give-feedback": "Give Feedback",
    "/donor/initiated-programs/view-beneficiaries-details/program-a":
      "Initiated Programs",
    "/donor/initiated-programs/view-beneficiaries-details/program-b":
      "Initiated Programs",
    "/donor/initiated-programs/view-beneficiaries-details/program-c":
      "Initiated Programs",
    "/donor/initiated-programs/view-beneficiaries-details/program-d":
      "Initiated Programs",
    "/donor/initiated-programs/view-beneficiaries-details/program-a":
      "Recipients",
    "/donor/initiated-programs/view-beneficiaries-details/program-b":
      "Recipients",
    "/donor/initiated-programs/view-beneficiaries-details/program-c":
      "Recipients",
    "/donor/initiated-programs/view-beneficiaries-details/program-d":
      "Recipients",
    "/donor/initiated-programs/view-report/program-a": "Reports",
    "/donor/initiated-programs/view-report/program-b": "Reports",
    "/donor/initiated-programs/view-report/program-c": "Reports",
    "/donor/initiated-programs/view-report/program-d": "Reports",
    "/donor/initiated-programs/view-frl/program-a": "Fund Release Letters",
    "/donor/initiated-programs/view-frl/program-b": "Fund Release Letters",
    "/donor/initiated-programs/view-frl/program-c": "Fund Release Letters",
    "/donor/initiated-programs/view-frl/program-d": "Fund Release Letters",
    "/donor/initiated-programs/view-uc/program-d": "Utilization Certificates",
    "/donor/initiated-projects/view-beneficiaries-details/program-a":
      "Initiated Project",
    "/donor/initiated-projects/view-beneficiaries-details/program-b":
      "Initiated Project",
    "/donor/initiated-projects/view-beneficiaries-details/program-c":
      "Initiated Project",
    "/donor/initiated-projects/view-beneficiaries-details/program-d":
      "Initiated Project",
    "/donor/initiated-projects/view-report/program-a": "Initiated Project",
    "/donor/initiated-projects/view-report/program-b": "Initiated Project",
    "/donor/initiated-projects/view-report/program-c": "Initiated Project",
    "/donor/initiated-projects/view-report/program-d": "Initiated Project",
    "/donor/initiated-projects/view-frl/program-a": "Initiated Project",
    "/donor/initiated-projects/view-frl/program-b": "Initiated Project",
    "/donor/initiated-projects/view-frl/program-c": "Initiated Project",
    "/donor/initiated-projects/view-frl/program-d": "Initiated Project",
    "/donor/initiated-projects/view-uc/program-a": "Initiated Project",
    "/donor/initiated-projects/view-uc/program-b": "Initiated Project",
    "/donor/initiated-projects/view-uc/program-c": "Initiated Project",
    "/donor/initiated-projects/view-uc/program-d": "Initiated Project",

    // Alumni routes
    "/alumni/dashboard": "Dashboard",
    "/alumni/giving-back": "Giving Back",
    "/alumni/pledge-list": "Pledge List",
    "/alumni/surveys": "Surveys",
    "/alumni/nomination": "Nomination",
    "/alumni/volunteer-mentorship-opportunity": "VH Booking",
    "/alumni/our-services": "Alumni Services",
    "/alumni/give-feedback": "Give Feedback",
    "/alumni/alumni-directory": "Alumni Directory",

    // Faculty routes
    "/faculty/dashboard": "Dashboard",
    "/faculty/cn-proposals/cn-proposal-form": "Concept Note Form",
    "/faculty/cn-proposals/cn-request-module": "Concept Notes Tracker",
    "/faculty/impact-report/submit-impact-report": "Submit Impact Report",
    "/faculty/impact-report/final-impact-report": "Final Impact Report",
    "/faculty/projects/faculty-projects-report": "Projects Report",
    "/faculty/uc": "UC",
    "/faculty/events": "Events Time Management",
    "/faculty/engagement": "Engagement",
    "/faculty/give-feedback": "Give Feedback",

    // Super Admin routes
    "/superadmin": "Super Dashboard",
    "/superadmin/profile": "Purchase & Selling & Reorder Reports",
    "/superadmin/analytics": "Data Display",
    "/superadmin/donations": "Donations",

    // Evaluation routes
    "/evaluation/nominations/skda": "SKDA Nominations",
    "/evaluation/nominations/daa": "DAA Nominations",
    "/evaluation/nominations/yaa": "YAA Nominations",
    "/evaluation/nominations/dsa": "DSA Nominations",
    "/evaluation/give-feedback": "Give Feedback",

    // Moderator routes
    "/moderator/nominations/skda": "SKDA Nominations",
    "/moderator/nominations/daa": "DAA Nominations",
    "/moderator/nominations/yaa": "YAA Nominations",
    "/moderator/nominations/dsa": "DSA Nominations",
    "/moderator/give-feedback": "Give Feedback",

    // USDMS routes
    "/us-dms/portal": "US DMS Portal",
    "/us-dms/give-feedback": "Give Feedback",
  };

  // Exact match first
  if (routeTitles[pathname]) {
    return routeTitles[pathname];
  }

  // Match dynamic routes (like /faculty/impact-report/final-impact-report/:id)
  for (const route in routeTitles) {
    if (route.includes("/:")) {
      const routePattern = route.split("/:")[0];
      if (pathname.startsWith(routePattern)) {
        return routeTitles[route];
      }
    }
  }

  // Default fallback
  const routeParts = pathname.split("/").filter((part) => part);
  if (routeParts.length > 1) {
    // Return the last part as title (capitalized)
    const lastPart = routeParts[routeParts.length - 1];
    return (
      lastPart.charAt(0).toUpperCase() + lastPart.slice(1).replace(/-/g, " ")
    );
  }

  return "IIT Kanpur"; // Default title
};
