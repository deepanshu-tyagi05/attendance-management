import type { LeaveEntitlement } from "../types/leaveEntitlement.types";
import { Calendar, Clock, FileText, CheckCircle2, XCircle, AlertCircle, Sparkles } from "lucide-react";
import { format } from "date-fns";

interface Props {
  balances: LeaveEntitlement[];
}

export default function LeaveBalanceTable({ balances }: Props) {
  if (!Array.isArray(balances) || balances.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 text-center animate-in fade-in duration-500">
        <div className="p-4 bg-indigo-50 rounded-full mb-4">
          <FileText className="w-8 h-8 text-indigo-400" />
        </div>
        <p className="text-gray-900 font-medium text-lg">No leave data found</p>
        <p className="text-gray-500 text-sm mt-1">Your leave entitlements will appear here.</p>
      </div>
    );
  }

  const rows = balances.flatMap((b) =>
    (b.leave_requests ?? []).map((req: any) => ({
      entitlementId: b.id,
      leaveType: b.leaveType?.type ?? "-",
      remaining: b.remaining_leaves,
      total: b.total_leaves,
      ...req,
    }))
  );

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 text-center animate-in fade-in duration-500">
        <div className="p-4 bg-indigo-50 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-indigo-400" />
        </div>
        <p className="text-gray-900 font-medium text-lg">No leave history</p>
        <p className="text-gray-500 text-sm mt-1">You haven't made any leave requests yet.</p>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approved
          </span>
        );
      case "REJECTED":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-100 shadow-sm">
            <XCircle className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-100 shadow-sm">
            <AlertCircle className="w-3.5 h-3.5" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Mobile Card View */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {rows.map((row) => (
          <div key={row.id} className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-xl border border-white/20 space-y-4 group transition-all hover:shadow-2xl active:scale-[0.98]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-base font-bold text-gray-900">{row.leaveType}</p>
                <div className="flex items-center gap-2 mt-1">
                   <div className="flex items-center gap-1 text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                    <Clock className="w-3 h-3" />
                    {row.remaining} Left
                   </div>
                </div>
              </div>
              {getStatusBadge(row.request_status)}
            </div>
            
            <div className="pt-4 border-t border-gray-100/50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Duration</p>
                <div className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-500" />
                  <span>
                    {format(new Date(row.from), "MMM d")} — {format(new Date(row.to), "MMM d, yyyy")}
                  </span>
                </div>
            </div>

            {row.reason && (
              <div className="pt-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Reason</p>
                <p className="text-sm text-gray-600 bg-gray-50/50 p-3 rounded-xl border border-gray-100/50 italic leading-relaxed">
                  "{row.reason}"
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden text-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Leave Type</th>
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Duration</th>
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Reason</th>
              <th className="px-6 py-5 text-left text-xs font-bold text-gray-500 uppercase tracking-widest">Status</th>
              <th className="px-6 py-5 text-center text-xs font-bold text-gray-500 uppercase tracking-widest">Remaining</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {rows.map((row) => (
              <tr key={row.id} className="group hover:bg-indigo-50/30 transition-all">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-100 transition-colors">
                        <FileText className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-gray-900">{row.leaveType}</span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 font-medium text-gray-600">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                    <span>
                      {format(new Date(row.from), "MMM d")} — {format(new Date(row.to), "MMM d, yyyy")}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <p className="text-gray-500 italic max-w-xs truncate" title={row.reason}>
                    {row.reason ? `"${row.reason}"` : "—"}
                  </p>
                </td>

                <td className="px-6 py-4">
                  {getStatusBadge(row.request_status)}
                </td>

                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {row.remaining} Days
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
