import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Calendar, FileText, X, Send, Clock, ChevronDown } from "lucide-react";

import { leaveApi } from "../api/leave.api";
import type { LeaveEntitlement } from "../types/leaveEntitlement.types";
import { useAuth } from "../../../providers/AuthProvider";

interface LeaveFormProps {
  entitlements: LeaveEntitlement[];
  loading: boolean;
}

export default function LeaveForm({
  entitlements,
  loading,
}: LeaveFormProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [leaveEntitlementId, setLeaveEntitlementId] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!user?.id) {
      Swal.fire({
        icon: "error",
        title: "Error", 
        text: "User not logged in",
        customClass: { popup: 'rounded-xl' }
      });
      return;
    }

    if (!fromDate || !toDate || !leaveEntitlementId) {
       Swal.fire({
        icon: "warning",
        title: "Missing Info", 
        text: "Please fill all required fields",
        confirmButtonColor: "#f59e0b",
        customClass: { popup: 'rounded-xl' }
      });
      return;
    }

    if (new Date(fromDate) > new Date(toDate)) {
        Swal.fire({
        icon: "error",
        title: "Invalid Date", 
        text: "From date cannot be after To date",
        confirmButtonColor: "#dc2626",
        customClass: { popup: 'rounded-xl' }
      });
      return;
    }

    try {
      setSubmitting(true);

      await leaveApi.apply({
        userId: user.id,
        leave_entitlements_id: leaveEntitlementId,
        from: fromDate,
        to: toDate,
        reason,
       
      });

      await Swal.fire({
        icon: "success",
        title: "Success", 
        text: "Leave applied successfully",
        confirmButtonColor: "#4f46e5",
        timer: 1500,
        showConfirmButton: false,
        customClass: { popup: 'rounded-xl' }
      });

      // Reset form
      setFromDate("");
      setToDate("");
      setLeaveEntitlementId("");
      setReason("");
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error?.response?.data?.message || "Failed to apply leave",
        confirmButtonColor: "#dc2626",
        customClass: { popup: 'rounded-xl' }
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl w-full border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-white flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Apply for Leave</h2>
          <p className="text-indigo-100 text-sm mt-1">
            Select your leave type and duration
          </p>
        </div>
        <div className="p-2 bg-white/10 rounded-full backdrop-blur-sm">
          <Clock className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Date Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* From */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              From Date
            </label>
            <div className="relative group">
              <Calendar className="h-5 w-5 text-gray-400 absolute left-3.5 top-2.5 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="pl-11 w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-900"
              />
            </div>
          </div>

          {/* To */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              To Date
            </label>
             <div className="relative group">
              <Calendar className="h-5 w-5 text-gray-400 absolute left-3.5 top-2.5 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="pl-11 w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-900"
              />
            </div>
          </div>
        </div>

        {/* Leave Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
            Leave Type
          </label>

          <div className="relative group">
             <Clock className="h-5 w-5 text-gray-400 absolute left-3.5 top-2.5 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
            <select
              value={leaveEntitlementId}
              onChange={(e) => setLeaveEntitlementId(e.target.value)}
              className="pl-11 w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-900 appearance-none cursor-pointer"
              disabled={loading}
            >
              <option value="">Select Leave Type</option>

              {entitlements.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.leaveType?.type} ({item.remaining_leaves} left)
                </option>
              ))}
            </select>
            <ChevronDown className="h-5 w-5 text-gray-400 absolute right-3.5 top-2.5 pointer-events-none" />
          </div>
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
            Reason
          </label>
          <div className="relative group">
            <FileText className="h-5 w-5 text-gray-400 absolute left-3.5 top-3 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
            <textarea
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason for leave..."
              className="pl-11 w-full border border-gray-200 rounded-xl px-4 py-2.5 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-gray-900 resize-none placeholder-gray-400"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
          <button
            onClick={() => navigate("/my-leaves")}
            className="px-5 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all flex items-center gap-2"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-violet-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-70 shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
          >
            {submitting ? (
              <>
                 <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                 Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Apply Leave
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
