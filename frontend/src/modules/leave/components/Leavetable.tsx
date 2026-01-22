import type { LeaveRequest } from "../types/leave.types";
import LeaveStatusBadge from "./LeaveStatusBadge";
import { Calendar, FileText, Clock, History } from "lucide-react";
import { format } from "date-fns";

interface Props {
  data: LeaveRequest[];
}

export default function LeaveTable({ data }: Props) {
  if (data.length === 0) {
     return (
        <div className="flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 text-center mt-6 animate-in fade-in duration-500">
          <div className="p-4 bg-indigo-50 rounded-full mb-4">
            <History className="w-8 h-8 text-indigo-400" />
          </div>
          <p className="text-gray-900 font-medium text-lg">No leave records found</p>
          <p className="text-gray-500 text-sm mt-1">Your leave applications will appear here.</p>
        </div>
      );
  }

  return (
    <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {data.map((leave) => (
          <div key={leave.id} className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/20 space-y-4 hover:shadow-2xl transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-base font-bold text-gray-900">{leave.leaveTypeName || "-"}</p>
                 <div className="text-xs font-semibold text-gray-500 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                  <span>
                    {format(new Date(leave.fromDate), "MMM d")} — {format(new Date(leave.toDate), "MMM d, yyyy")}
                  </span>
                </div>
              </div>
              <LeaveStatusBadge status={leave.status} />
            </div>
             <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  <span>Applied on {format(new Date(leave.createdAt), "MMM d, yyyy")}</span>
                </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
        <table className="w-full text-sm">
          {/* TABLE HEAD */}
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Leave Type</th>
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Duration</th>
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Applied On</th>
              <th className="px-6 py-5 text-center text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody className="divide-y divide-gray-50">
            {data.map((leave) => (
              <tr
                key={leave.id}
                className="group hover:bg-indigo-50/30 transition-all font-medium"
              >
                 <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-100 transition-colors">
                      <FileText className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-gray-900">{leave.leaveTypeName || "-"}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    <span>
                      {format(new Date(leave.fromDate), "MMM d")} — {format(new Date(leave.toDate), "MMM d, yyyy")}
                    </span>
                  </div>
                </td>
               
                <td className="px-6 py-4 text-gray-500">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-300" />
                    {format(new Date(leave.createdAt), "MMM d, yyyy")}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <LeaveStatusBadge status={leave.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
