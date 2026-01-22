import { useState } from "react";
import { leaveTypeApi } from "../api/leaveType.api";
import Swal from "sweetalert2";
import { X, Save, FileText, Calendar } from "lucide-react";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddLeaveTypeModal({ onClose, onSuccess }: Props) {
  const [type, setType] = useState("");
  const [description, setDescription] = useState("");
  const [maxDays, setMaxDays] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!type.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Required Field",
        text: "Please enter a leave type name",
        customClass: { popup: 'rounded-2xl' }
      });
      return;
    }

    try {
      setLoading(true);
      await leaveTypeApi.create({
        type,
        description,
        max_consecutive_days: maxDays ? Number(maxDays) : undefined,
      });

      await Swal.fire({
        icon: "success",
        title: "Success",
        text: "Leave type has been created successfully",
        timer: 1500,
        showConfirmButton: false,
        customClass: { popup: 'rounded-2xl' }
      });
      onSuccess();
      onClose();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to create leave type",
        customClass: { popup: 'rounded-2xl' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 animate-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-linear-to-r from-gray-50/50 to-white/50">
          <h3 className="text-xl font-bold bg-linear-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent flex items-center gap-2">
             Add Leave Type
          </h3>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
               <FileText className="w-4 h-4 text-indigo-500" />
               Leave Type Name
            </label>
            <input
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none placeholder:text-gray-400"
              placeholder="e.g. Sick Leave, Casual Leave"
              value={type}
              onChange={(e) => setType(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
             <label className="text-sm font-medium text-gray-700">Description <span className="text-gray-400 font-normal">(Optional)</span></label>
            <textarea
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none placeholder:text-gray-400 resize-none"
              placeholder="Brief description of when this leave applies..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

           {/* Max Days */}
           <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" />
              Max Consecutive Days
            </label>
            <input
              type="number"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none placeholder:text-gray-400"
              placeholder="e.g. 5"
              value={maxDays}
              onChange={(e) => setMaxDays(e.target.value === "" ? "" : Number(e.target.value))}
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
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2 rounded-lg font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-pulse">Saving...</span>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Type
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
