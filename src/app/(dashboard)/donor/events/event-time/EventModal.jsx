import { X, CalendarCheck } from "lucide-react";
import { useState } from "react";

export default function ChooseSlotModal({
  open,
  onClose,
  eventName,
  eventCategory,
}) {
  if (!open) return null;

  const [selectedSlot, setSelectedSlot] = useState("");
  const [slotType, setSlotType] = useState("");
  const [attendees, setAttendees] = useState(1);
  const [requirements, setRequirements] = useState("");
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const validate = () => {
    // if (!selectedSlot) {
    //   setToast({
    //     title: "Selection Required",
    //     message: "Please select a time slot",
    //   });
    //   return false;
    // }

    // if (!slotType) {
    //   setToast({
    //     title: "Selection Required",
    //     message: "Please select slot type",
    //   });
    //   return false;
    // }

    if (!attendees || attendees < 1 || attendees > 50) {
      setToast({
        title: "Invalid Input",
        message: "Attendees must be between 1 and 50",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = () => {
    if (!validate()) {
      setTimeout(() => setToast(null), 3000);
      return;
    }

    const payload = {
      eventName,
      eventCategory,
      selectedSlot,
      slotType,
      attendees,
      requirements,
    };

    console.log("Form Data:", payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-99 flex justify-center bg-black/50 backdrop-blur-sm p-4">
      {toast && (
        <div className="fixed top-6 right-6 z-[9999] flex items-center gap-4 bg-[#2c2f36] text-white px-5 py-4 rounded-xl shadow-lg border-l-4 border-yellow-400 animate-slide-in">
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-400 text-black font-bold">
            !
          </div>

          <div>
            <p className="font-semibold">{toast.title}</p>
            <p className="text-sm text-gray-300">{toast.message}</p>
          </div>

          <button
            onClick={() => setToast(null)}
            className="ml-2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      <div className="w-full max-w-xl mt-20 mb-10 rounded-2xl border border-gray-200 dark:border-gray-600 shadow-2xl bg-white dark:bg-gray-800 overflow-y-auto max-h-fit">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-br from-brand-600 to-brand-700 text-white rounded-t-2xl">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CalendarCheck className="w-5 h-5" />
            Choose Available Time Slots
          </h3>

          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5 text-gray-900 dark:text-gray-100">
          {/* Selected Event */}
          <div>
            <label className="block mb-2 font-semibold text-sm">
              Selected Event
            </label>
            <div className="p-3 rounded-lg bg-brand-400/20 dark:bg-gray-700">
              <strong>{eventName}</strong>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {eventCategory}
              </div>
            </div>
          </div>

          {/* Slots */}
          <div>
            <label className="block mb-2 font-semibold text-sm">
              Available Time Slots
            </label>
            <div className="border border-gray-200 dark:border-gray-600 rounded-lg divide-y">
              {["18:00 - 22:00", "19:00 - 23:00"].map((slot) => (
                <label key={slot} className="flex gap-3 p-4 cursor-pointer">
                  <input
                    type="radio"
                    name="slot"
                    value={slot}
                    checked={selectedSlot === slot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                  />
                  <div>
                    <div className="font-semibold">{slot}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Thursday, February 15, 2024 | Grand Ballroom, Alumni
                      Center
                    </div>
                  </div>
                </label>
              ))}
            </div>
            {errors.slot && (
              <p className="text-red-500 text-sm mt-1">{errors.slot}</p>
            )}
          </div>

          {/* <div>
            <label className="block mb-2 font-semibold text-sm">
              Select Slot Type
            </label>
            <select
              value={slotType}
              onChange={(e) => setSlotType(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-transparent"
            >
              <option value="">Select type</option>
              <option>Full Event Slot</option>
              <option>Partial Attendance</option>
            </select>
            {errors.slotType && (
              <p className="text-red-500 text-sm mt-1">{errors.slotType}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-semibold text-sm">
              Number of Attendees
            </label>
            <input
              type="number"
              min="1"
              max="50"
              value={attendees}
              onChange={(e) => setAttendees(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-600 bg-transparent"
            />
            {errors.attendees && (
              <p className="text-red-500 text-sm mt-1">{errors.attendees}</p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-semibold text-sm">
              Additional Requirements
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-600 resize-y bg-transparent"
            />
          </div> */}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-lg bg-brand-600 dark:bg-brand-500 text-white text-sm flex items-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" />
            Confirm Slot Selection
          </button>
        </div>
      </div>
    </div>
  );
}
