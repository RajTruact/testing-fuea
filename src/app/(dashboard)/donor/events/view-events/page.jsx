"use client";

import React, { useState } from "react";
import ChooseSlotModal from "../event-time/EventModal";
import DonationButton from "@/src/components/ui/button/DonationButton";
import AddCustomSlotModal from "../event-time/CustomSlotEvent";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";
import { CalendarCheck, PlusCircle, List } from "lucide-react";

export default function ViewEvents() {
  const [openModal, setOpenModal] = useState(false);
  const [openAddCustom, setOpenAddCustom] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      name: "HCL Foundation",
      fullDate: "Feb 15-16, 2024",
      date: "Feb 15-16, 2024",
      category: "Fundraiser",
      status: "SLOTS AVAILABLE",
    },
    {
      name: "One Day Workshop on Watershed Development",
      fullDate: "04.04.2025",
      date: "04.04.2025",
      category: "Workshop",
      status: "SLOTS AVAILABLE",
    },
    {
      name: "Introductory Workshop on Exoplanet Detection",
      fullDate: "04.04.2025 - 06.04.2025",
      date: "04-06.04.2025",
      category: "Astronomy",
      status: "SLOTS AVAILABLE",
    },
  ];

  return (
    <div className="w-full h-full bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
      {/* Heading */}
      <div className="flex items-center gap-2 mb-4">
        <List className="text-brand-600 dark:text-brand-400 font-bold w-6 h-6" />
        <h1 className="sm:text-xl text-md font-bold dark:text-white text-gray-700">
          Events List
        </h1>
      </div>

      <div className="bg-white/80 dark:bg-[#1D1F24]  border border-gray-200/60 dark:border-white/10 rounded-xl overflow-x-auto shadow-md">
        <Table className="w-full">
          {/* Header */}
          <TableHeader>
            <TableRow className="bg-brand-600 dark:bg-brand-500 hover:bg-brand-700 dark:hover:bg-brand-600 transition-colors">
              {["EVENT NAME", "DATE", "CATEGORY", "ACTIONS"].map((h) => (
                <TableCell
                  key={h}
                  isHeader
                  className="px-6 py-4 text-white font-semibold text-sm text-start"
                >
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>

          {/* Body */}
          <TableBody className="divide-y divide-gray-200 dark:divide-white/10">
            {events.map((item, i) => (
              <TableRow
                key={i}
                className="transition cursor-pointer hover:bg-brand-100/50 dark:hover:bg-gray-700"
              >
                {/* Event Name */}
                <TableCell className="px-6 py-4">
                  <div className="font-semibold text-gray-900 dark:text-gray-100">
                    {item.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {item.fullDate}
                  </div>
                </TableCell>

                {/* Date */}
                <TableCell className="px-6 py-4 text-gray-800 dark:text-gray-200">
                  {item.date}
                </TableCell>

                {/* Category */}
                <TableCell className="px-6 py-4">
                  <span className="bg-brand-100/40 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-sm px-3 py-1 rounded-full font-medium">
                    {item.category}
                  </span>
                </TableCell>

                {/* Actions */}
                <TableCell className="px-6 py-4">
                  <div className="flex gap-3">
                    <DonationButton
                      onClick={() => {
                        setSelectedEvent(item);
                        setOpenModal(true);
                      }}
                      className="bg-brand-600 dark:bg-brand-500 hover:bg-brand-700 dark:hover:bg-brand-600 text-white px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Choose Slots
                    </DonationButton>

                    <button
                      onClick={() => {
                        setSelectedEvent(item);
                        setOpenAddCustom(true);
                      }}
                      className="border border-brand-600 dark:border-brand-400 text-brand-600 hover:bg-brand-50 dark:text-brand-400 dark:hover:bg-brand-500/10 px-4 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition"
                    >
                      <PlusCircle className="w-4 h-4" />
                      Custom Slots
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ChooseSlotModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        eventName={selectedEvent?.name}
        eventCategory={selectedEvent?.category}
      />

      <AddCustomSlotModal
        open={openAddCustom}
        onClose={() => setOpenAddCustom(false)}
        eventName={selectedEvent?.name}
        eventCategory={selectedEvent?.category}
      />
    </div>
  );
}
