"use client";
import { useState } from "react";
import {
  Users,
  Clock,
  Calendar,
  MapPin,
  SlidersHorizontal,
  CalendarCheck,
  PlusCircle,
  CalendarCog,
} from "lucide-react";
import DonationButton from "@/src/components/ui/button/DonationButton";
import ChooseSlotModal from "./EventModal";
import AddCustomSlotModal from "./CustomSlotEvent";

const events = [
  {
    name: "HCL Foundation",
    category: "Fundraiser",
    description:
      "Join us for an evening of fundraising and entertainment to support educational initiatives.",
    organizer: "Charity Foundation",
    slots: [
      {
        time: "18:00 - 22:00",
        date: "Thursday, February 15, 2024",
        venue: "Grand Ballroom, Alumni Center",
      },
      {
        time: "19:00 - 23:00",
        date: "Friday, February 16, 2024",
        venue: "Grand Ballroom, Alumni Center",
      },
    ],
  },
  {
    name: "Watershed Development Workshop",
    category: "Workshop",
    description: "Hands-on workshop on watershed development under PMKSY-2.0.",
    organizer: "Govt. Initiative",
    slots: [
      {
        time: "10:00 - 14:00",
        date: "Thursday, April 4, 2025",
        venue: "Seminar Hall A",
      },
    ],
  },
  {
    name: "Exoplanet Detection",
    category: "Astronomy",
    description:
      "Introductory workshop on exoplanet detection and characterization.",
    organizer: "Space Society",
    slots: [
      {
        time: "09:00 - 12:00",
        date: "Friday, April 5, 2025",
        venue: "Science Auditorium",
      },
      {
        time: "14:00 - 18:00",
        date: "Saturday, April 6, 2025",
        venue: "Science Auditorium",
      },
    ],
  },
];

const EventTimeSlots = () => {
  const [openModal, setOpenModal] = useState(false);
  const [openAddCustom, setOpenAddCustom] = useState(false);
  const [selectedEvent] = useState(events[0]); // top-most default

  return (
    <div className="bg-white dark:bg-gray-800 mb-10 text-gray-900 dark:text-gray-100 shadow-md p-8 rounded-2xl">
      <div className="rounded-xl  overflow-hidden">
        <div className=" flex items-center gap-2 mb-4">
          <CalendarCog className="w-6 h-6 text-brand-700 dark:text-brand-500" />
          <h1 className="text-xl font-bold">Available Event Time Slots</h1>
        </div>
        <div className="flex flex-col md:flex-row  hover:border-2 hover:border-brand-600 rounded-xl">
          {/* Left Panel */}
          <div className="flex-1 bg-gradient-to-br from-brand-500 to-brand-600 text-white p-6 md:p-8 rounded-tl-xl">
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              {selectedEvent.name}
            </h3>

            <span className="inline-block px-5 py-2 bg-white/20 rounded-full text-sm font-semibold mb-5 w-fit">
              {selectedEvent.category}
            </span>

            <p className="text-sm md:text-base mb-6 opacity-90">
              {selectedEvent.description}
            </p>

            <div className="flex items-center gap-2 text-sm">
              <Users className="w-4 h-4" />
              <span>Organized by: {selectedEvent.organizer}</span>
            </div>
          </div>

          {/* Right Panel */}
          <div className="flex-[2] p-6 md:p-8 rounded-xl">
            {/* Time Slots */}
            <div className="mb-6">
              <div className="font-semibold mb-3 flex items-center gap-2 text-brand-600 dark:text-brand-500">
                <Clock className="w-4 h-4" />
                Available Time Slots
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4 mb-6">
                {selectedEvent.slots.map((slot, index) => (
                  <div
                    key={index}
                    className="bg-gray-25 dark:bg-gray-700 rounded-lg p-5  hover:border-2 hover:border-brand-600 cursor-pointer transition-all duration-300 ease-in-out"
                  >
                    <div className="text-lg font-bold text-brand-600 dark:text-brand-500 mb-2">
                      {slot.time}
                    </div>

                    <div className="text-sm font-medium text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {slot.date}
                    </div>

                    <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2 pt-2 border-t border-dashed border-gray-300 dark:border-gray-600">
                      <MapPin className="w-4 h-4" />
                      {slot.venue}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Management */}
            <div className="rounded-lg p-5 border border-gray-200 dark:border-gray-600 bg-brand-400/20">
              <div className="text-base md:text-lg font-semibold text-brand-600 dark:text-brand-500 mb-4 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Time Slot Management
              </div>

              <div className="flex gap-4 flex-wrap">
                <DonationButton
                  onClick={() => setOpenModal(true)}
                  className="bg-brand-600 dark:bg-brand-500 hover:bg-brand-700 dark:hover:bg-brand-600 text-white px-6 py-3 rounded-lg text-sm font-medium flex items-center gap-2"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Choose Available Slots
                </DonationButton>

                <ChooseSlotModal
                  open={openModal}
                  onClose={() => setOpenModal(false)}
                  eventName={selectedEvent.name}
                  eventcategory={selectedEvent.category}
                />

                <button
                  onClick={() => setOpenAddCustom(true)}
                  className=" border-2 border-brand-500 px-6 py-3 text-brand-500 rounded-lg text-sm font-medium flex items-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-brand-500" />
                  Add Custom Slots
                </button>

                <AddCustomSlotModal
                  open={openAddCustom}
                  onClose={() => setOpenAddCustom(false)}
                  eventName={selectedEvent.name}
                  eventcategory={selectedEvent.category}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventTimeSlots;
