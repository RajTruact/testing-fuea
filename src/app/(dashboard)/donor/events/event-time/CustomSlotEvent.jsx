import { X, PlusCircle, AlertTriangle, Calendar, Clock } from "lucide-react";
import { useState, useRef } from "react";

export default function AddCustomSlotModal({
  open,
  onClose,
  eventName,
  eventCategory,
}) {
  const [form, setForm] = useState({
    slotName: "",
    date: "",
    duration: "",
    startTime: "",
    endTime: "",
    location: "",
    description: "",
    maxParticipants: "",
  });

  const [toast, setToast] = useState(null);

  const dateRef = useRef(null);
  const startRef = useRef(null);
  const endRef = useRef(null);

  if (!open) return null;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.slotName) return showToast("Please enter slot name");
    if (!form.date) return showToast("Please select date");
    if (!form.duration) return showToast("Please select duration");
    if (!form.startTime) return showToast("Please select start time");
    if (!form.endTime) return showToast("Please select end time");
    if (!form.location) return showToast("Please enter location");
    if (!form.maxParticipants)
      return showToast("Please enter max participants");

    if (form.startTime >= form.endTime)
      return showToast("End time must be after start time");

    console.log("VALID DATA:", form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-99 flex justify-center bg-black/50 backdrop-blur-sm p-4">
      {/* Toast */}
      {/* {toast && (
        <div className="fixed top-5 right-5 bg-gray-800 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 border-l-4 border-yellow-400">
          <AlertTriangle className="text-yellow-400" />
          <div>
            <div className="font-semibold">Selection Required</div>
            <div className="text-sm">{toast}</div>
          </div>
        </div>
      )} */}

      <div className="w-full max-w-xl mt-20 mb-10 rounded-2xl border shadow-2xl bg-white dark:bg-gray-800 overflow-y-auto max-h-fit">
        {/* Header */}
        <div className="flex justify-between px-6 py-4 bg-gradient-to-br from-brand-600 to-brand-700 text-white">
          <h3 className="flex items-center gap-2">
            <PlusCircle /> Add Custom Time Slots
          </h3>
          <button onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5">
          <div>
            <label>Event</label>
            <div className="p-3 bg-brand-400/20 dark:bg-gray-700 rounded">
              <strong>{eventName}</strong>
              <div>{eventCategory}</div>
            </div>
          </div>

          {/* <div>
            <label>Custom Slot Name</label>
            <input
              name="slotName"
              value={form.slotName}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div> */}

          {/* Date + Duration */}
          <div className="grid grid-cols-1 gap-4">
            {/* Date Picker */}
            <div>
              <label>Date</label>
              <div className="relative">
                <input
                  ref={dateRef}
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full p-3 border rounded pr-10"
                />
                <Calendar
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => dateRef.current.showPicker()}
                />
              </div>
            </div>

            {/* <div>
              <label>Duration</label>
              <select
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="w-full p-3 border rounded"
              >
                <option value="">Select</option>
                <option value="1">1 hour</option>
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
                <option value="4">4 hours</option>
              </select>
            </div> */}
          </div>

          {/* Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Start Time</label>
              <div className="relative">
                <input
                  ref={startRef}
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className="w-full p-3 border rounded pr-10"
                />
                <Clock
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => startRef.current.showPicker()}
                />
              </div>
            </div>

            <div>
              <label>End Time</label>
              <div className="relative">
                <input
                  ref={endRef}
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className="w-full p-3 border rounded pr-10"
                />
                <Clock
                  className="absolute right-3 top-3 cursor-pointer"
                  onClick={() => endRef.current.showPicker()}
                />
              </div>
            </div>
          </div>

          {/* <div>
            <label>Location</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>

          <div>
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>

          <div>
            <label>Maximum Participants</label>
            <input
              type="number"
              name="maxParticipants"
              value={form.maxParticipants}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div> */}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t">
          <button onClick={onClose} className="border px-4 py-2 rounded">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-brand-600 text-white px-4 py-2 rounded flex gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Create Custom Slot
          </button>
        </div>
      </div>
    </div>
  );
}
