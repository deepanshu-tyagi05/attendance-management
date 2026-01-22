import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { publicHolidaysApi } from "../api/publicHolidays.api";
import type { PublicHoliday } from "../types/publicHolidays.types";
import { X, Calendar, Type, Save } from "lucide-react";

interface Props {
  holiday: PublicHoliday | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PublicHolidayModal({
  holiday,
  onClose,
  onSuccess,
}: Props) {
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (holiday) {
      setDate(holiday.date.slice(0, 10));
      setName(holiday.name || "");
    }
  }, [holiday]);

  const handleSubmit = async () => {
    if (!date) {
      Swal.fire({
        icon: "warning",
        title: "Date required",
        text: "Please select a holiday date",
        customClass: { popup: "rounded-2xl" },
      });
      return;
    }

    try {
      setLoading(true);

      if (holiday) {
        await publicHolidaysApi.update(holiday.id, { date, name });
      } else {
        await publicHolidaysApi.create({ date, name });
      }

      await Swal.fire({
        icon: "success",
        title: holiday ? "Holiday Updated" : "Holiday Created",
        text: holiday
          ? "Holiday updated successfully."
          : "Holiday added successfully.",
        timer: 1500,
        showConfirmButton: false,
        customClass: { popup: "rounded-2xl" },
      });

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error("Holiday save error:", error);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error?.response?.data?.message ||
          "Something went wrong. Please try again.",
        customClass: { popup: "rounded-2xl" },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-linear-to-r from-gray-50/50 to-white/50">
          <h2 className="text-xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            {holiday ? "Edit Holiday" : "New Holiday"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-500" />
              Date
            </label>
            <input
              type="date"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Type className="w-4 h-4 text-purple-500" />
              Name <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none placeholder:text-gray-400"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Diwali, Christmas"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50/50 flex justify-end gap-3 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading || !date}
            className="flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:scale-95 transition-all disabled:opacity-50 disabled:shadow-none disabled:active:scale-100"
          >
            {loading ? (
              <span className="animate-pulse">Saving...</span>
            ) : (
              <>
                <Save className="w-4 h-4" />
                {holiday ? "Update" : "Create"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
