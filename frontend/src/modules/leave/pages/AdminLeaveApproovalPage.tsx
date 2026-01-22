import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { leaveApi } from "../api/leave.api";
import type { LeaveRequest } from "../types/leave.types";
import { 
  CheckCircle, 
  XCircle, 
  Calendar, 
  User, 
  FileText, 
  Clock, 
  Filter,
  Loader2
} from "lucide-react";

// Helper for status badge
function StatusBadge({ status }: { status: string }) {
  const styles = {
    APPROVED: "bg-emerald-100 text-emerald-700 border-emerald-200",
    REJECTED: "bg-rose-100 text-rose-700 border-rose-200",
    PENDING: "bg-amber-100 text-amber-700 border-amber-200",
  };
  
  const currentStyle = styles[status as keyof typeof styles] || "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${currentStyle} inline-flex items-center gap-1.5`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'APPROVED' ? 'bg-emerald-500' : status === 'REJECTED' ? 'bg-rose-500' : 'bg-amber-500'}`} />
      {status}
    </span>
  );
}

export default function AdminLeaveApproovalPage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [status, setStatus] = useState<string>("PENDING");
  const [loading, setLoading] = useState(false);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      const res = await leaveApi.getAllAdminLeaves(status);

      const data =
        res.data?.data?.items ||
        res.data?.data ||
        res.data ||
        [];

      setLeaves(data);
    } catch (err) {
      console.error("Failed to load leave requests", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, [status]);

  const updateStatus = async (
    id: string,
    status: "APPROVED" | "REJECTED"
  ) => {
     const actionText = status === "APPROVED" ? "Approve" : "Reject";
     const actionColor = status === "APPROVED" ? "#10b981" : "#ef4444";

    const confirm = await Swal.fire({
      title: `${actionText} Request?`,
      text: `Are you sure you want to ${actionText.toLowerCase()} this leave request?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: actionColor,
      cancelButtonColor: "#6b7280",
      confirmButtonText: `Yes, ${actionText} it!`,
      customClass: {
        popup: "rounded-2xl",
        confirmButton: "px-4 py-2 rounded-lg font-medium",
        cancelButton: "px-4 py-2 rounded-lg font-medium",
      }
    });

    if (!confirm.isConfirmed) return;

    try {
      await leaveApi.updateLeaveStatus({
        id: id,
        request_status : status,
      });

      Swal.fire({
        title: "Success!",
        text: `Request has been ${status.toLowerCase()}.`,
        icon: "success", 
        timer: 1500,
        showConfirmButton: false,
        customClass: { popup: "rounded-2xl" }
      });
      fetchLeaves();
    } catch (err: any) {
      Swal.fire({
        title: "Error",
        text: err?.response?.data?.message || "Action failed",
        icon: "error",
        customClass: { popup: "rounded-2xl" }
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
            Leave Requests
          </h1>
          <p className="text-gray-500 mt-1">Manage employee leave approvals</p>
        </div>

        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-sm transition-all appearance-none min-w-[150px]"
          >
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
          <p className="text-gray-500 font-medium">Loading requests...</p>
        </div>
      ) : leaves.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20">
           <div className="p-4 bg-gray-50 rounded-full mb-4">
             <FileText className="w-8 h-8 text-gray-400" />
           </div>
           <p className="text-gray-500 font-medium">No leave requests found</p>
           <p className="text-sm text-gray-400">Try changing the filter status</p>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
          {/* ================= Desktop Table ================= */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Leave Details</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {leaves.map((leave) => (
                  <tr key={leave.id} className="group hover:bg-gray-50/80 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                          <User className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{leave.user?.fullName}</div>
                          <div className="text-xs text-gray-500">{leave.user?.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1">
                         <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                           <FileText className="w-3.5 h-3.5 text-gray-400" />
                           {leave.leave_entitlements?.leaveType?.type}
                         </div>
                         <p className="text-xs text-gray-500 max-w-xs truncate" title={leave.reason}>
                           {leave.reason}
                         </p>
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                       <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-3.5 h-3.5 text-purple-500" />
                          <span>{new Date(leave.from).toLocaleDateString()}</span>
                          <span className="text-gray-300">→</span>
                          <span>{new Date(leave.to).toLocaleDateString()}</span>
                       </div>
                       <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-400 pl-5">
                          <Clock className="w-3 h-3" />
                          {Math.ceil((new Date(leave.to).getTime() - new Date(leave.from).getTime()) / (1000 * 3600 * 24)) + 1} Days
                       </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={leave.request_status} />
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right">
                       <div className="flex justify-end gap-2">
                        {leave.request_status === "PENDING" && (
                          <>
                            <button
                              onClick={() => updateStatus(leave.id, "APPROVED")}
                              className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 transition-colors"
                              title="Approve"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>

                            <button
                              onClick={() => updateStatus(leave.id, "REJECTED")}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors"
                              title="Reject"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ================= Mobile Cards ================= */}
          <div className="md:hidden divide-y divide-gray-100">
            {leaves.map((leave) => (
              <div key={leave.id} className="p-4 space-y-4">
                <div className="flex justify-between items-start">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-medium">
                        {leave.user?.fullName?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{leave.user?.fullName}</p>
                        <p className="text-xs text-gray-500">{leave.leave_entitlements?.leaveType?.type}</p>
                      </div>
                   </div>
                   <StatusBadge status={leave.request_status} />
                </div>

                <div className="bg-gray-50/50 rounded-xl p-3 space-y-2 text-sm">
                   <div className="flex items-center gap-2 text-gray-600">
                     <Calendar className="w-4 h-4 text-indigo-500" />
                     <span>{new Date(leave.from).toLocaleDateString()} - {new Date(leave.to).toLocaleDateString()}</span>
                   </div>
                   <div className="flex items-start gap-2 text-gray-600">
                     <FileText className="w-4 h-4 text-indigo-500 mt-0.5" />
                     <p className="flex-1">{leave.reason}</p>
                   </div>
                </div>

                {leave.request_status === "PENDING" && (
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => updateStatus(leave.id, "APPROVED")}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-emerald-600 text-white rounded-xl font-medium shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                    <button
                      onClick={() => updateStatus(leave.id, "REJECTED")}
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-white border border-rose-200 text-rose-600 rounded-xl font-medium hover:bg-rose-50 active:scale-95 transition-all"
                    >
                       <XCircle className="w-4 h-4" /> Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
