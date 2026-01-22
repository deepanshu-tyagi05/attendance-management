import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { leaveApi } from "../api/leave.api";
import type { LeaveRequest } from "../types/leave.types";
import LeaveTable from "../components/Leavetable";
import { Plus, Filter } from "lucide-react";

export default function MyLeavesPage() {
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [status, setStatus] = useState<string>("");
  const navigate = useNavigate();

  const fetchLeaves = async () => {
    const res = await leaveApi.getMyLeaves(status);
    setLeaves(res.data.data || []);
  };

  useEffect(() => {
    fetchLeaves();
  }, [status]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
             My Leaves
          </h1>
          <p className="text-gray-500 mt-2 font-medium">View and manage your leave applications</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Status Filter */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 transition-colors" />
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="pl-9 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 appearance-none transition-all cursor-pointer shadow-sm hover:border-gray-300"
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Apply Leave Button */}
          <button
            onClick={() => navigate("/apply-leave")}
            className="flex items-center gap-2 px-6 py-2.5 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-500/30 hover:from-indigo-700 hover:to-violet-700 hover:-translate-y-0.5 active:translate-y-0 transition-all"
          >
            <Plus className="w-4 h-4" />
            Apply Leave
          </button>
        </div>
      </div>

      {/* TABLE */}
      <LeaveTable data={leaves} />
    </div>
  );
}
