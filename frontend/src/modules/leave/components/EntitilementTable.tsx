import { useEffect, useState } from "react";
import { leaveEntitlementApi } from "../api/leaveEntitlement.api";
import { ArrowLeft, FileText, CheckCircle, Clock, PieChart, AlertCircle, Loader2 } from "lucide-react";

export default function EntitlementTable({
  user,
  onBack,
}: {
  user: any;
  onBack: () => void;
}) {
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id) {
      fetchEntitlements();
    }
  }, [user?.id]);

  const fetchEntitlements = async () => {
    try {
      const res = await leaveEntitlementApi.getByUserId(user.id);
      const data = res?.data || [];
      setRows(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch entitlements", error);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 animate-in fade-in duration-500">
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full animate-pulse" />
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin relative" />
        </div>
        <p className="mt-4 text-sm font-bold text-gray-500 animate-pulse tracking-widest uppercase">Fetching Entitlements...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 animate-in zoom-in-95 duration-300">
      <div className="flex items-center gap-6 mb-8">
        <button
          onClick={onBack}
          className="group p-3 bg-white border border-gray-100 text-gray-400 hover:text-indigo-600 hover:border-indigo-100 hover:shadow-lg rounded-2xl transition-all active:scale-95"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Leave Entitlements</h2>
          <div className="flex items-center gap-2 mt-1">
             <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
             <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">
               Profile: <span className="text-indigo-600">{user?.fullName || user?.name}</span>
             </p>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white/50">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-gray-100">
              <th className="px-8 py-5 text-left text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Leave Type</th>
              <th className="px-8 py-5 text-center text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Total</th>
              <th className="px-8 py-5 text-center text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Used</th>
              <th className="px-8 py-5 text-center text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Remaining</th>
              <th className="px-8 py-5 text-center text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">In Progress</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                  <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="p-5 bg-indigo-50 rounded-3xl animate-bounce">
                      <FileText className="w-8 h-8 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-lg font-black text-gray-900 tracking-tight">No Entitlements Assigned</p>
                      <p className="text-sm font-medium text-gray-500 mt-1">This employee has no leave types configured yet.</p>
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="group hover:bg-indigo-50/30 transition-all duration-300">
                  <td className="px-8 py-5">
                    <span className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {row.leaveType?.type || "-"}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gray-50 border border-gray-100 text-gray-700 text-sm font-bold shadow-sm">
                      <PieChart className="w-4 h-4 text-indigo-500" />
                      {row.total_leaves ?? 0}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-bold shadow-sm">
                      <CheckCircle className="w-4 h-4" />
                      {row.used_leaves ?? 0}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-bold shadow-sm">
                      <Clock className="w-4 h-4" />
                      {row.remaining_leaves ?? 0}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 text-sm font-bold shadow-sm">
                      <AlertCircle className="w-4 h-4" />
                      {row.under_process ?? 0}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
