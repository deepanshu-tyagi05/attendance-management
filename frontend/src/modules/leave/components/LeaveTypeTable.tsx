import type { LeaveType } from "../types/leavetype.types";
import { Edit2, FileText, Calendar, Layers } from "lucide-react";

interface Props {
  data: LeaveType[];
  onEdit: (leaveType: LeaveType) => void;
}

export default function LeaveTypeTable({ data, onEdit }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 text-center">
        <div className="p-4 bg-indigo-50 rounded-full mb-4">
          <Layers className="w-8 h-8 text-indigo-400" />
        </div>
        <p className="text-gray-900 font-medium text-lg">No leave types found</p>
        <p className="text-gray-500 text-sm mt-1">Get started by creating a new leave type.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Max Days</th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {data.map((lt) => (
              <tr key={lt.id} className="group hover:bg-gray-50/80 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                   <div className="flex items-center gap-3">
                      <div className="p-2 bg-violet-50 text-violet-600 rounded-lg group-hover:bg-violet-100 transition-colors">
                        <FileText className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{lt.type}</span>
                   </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-gray-500 max-w-xs truncate">{lt.description || "No description provided"}</p>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Calendar className="w-3.5 h-3.5" />
                    {lt.max_consecutive_days ?? "Unilimited"} days
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onEdit(lt)}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    title="Edit Leave Type"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
