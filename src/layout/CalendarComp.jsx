import React from "react";
import { Calendar } from "lucide-react";

const CompactDateDisplay = () => {
  const today = new Date();
  
  // Format date
  const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' });
  const month = today.toLocaleDateString('en-US', { month: 'long' });
  const date = today.getDate();
  const year = today.getFullYear();

  return (
    <div className="inline-flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-brand-400/80 rounded-lg">
      <Calendar className="w-4 h-4 text-brand-600 dark:text-white" />
      <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
        {dayOfWeek}, {month} {date}, {year}
      </div>
    </div>
  );
};

export default CompactDateDisplay;