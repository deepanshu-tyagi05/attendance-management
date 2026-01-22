import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { leaveEntitlementApi } from "../api/leaveEntitlement.api";
import { leaveTypeApi } from "../api/leaveType.api";
import { employeeApi } from "../../employee/api/employee.api";
import type { LeaveType } from "../types/leavetype.types";
import { UserPlus, X, Briefcase, FileText, Hash, ChevronDown } from "lucide-react";

interface User {
  id: string;
  fullName: string;
  entitlements?: any[];
}

interface Props {
  users: any[];
  onClose: () => void;
  onSuccess: () => void;
}

export default function AssignLeaveModal({ onClose, onSuccess }: Props) {
  const [users, setUsers] = useState<User[]>([]);
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [userId, setUserId] = useState<string>("");
  const [leaveTypeId, setLeaveTypeId] = useState("");
  const [totalLeaves, setTotalLeaves] = useState<number | "">("");
  const [loading, setLoading] = useState(false);

  // ✅ FETCH USERS + LEAVE TYPES
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, leaveTypeRes] = await Promise.all([
          employeeApi.getAll(),
          leaveTypeApi.getAll(),
        ]);

        // USERS
        const usersData =
          userRes?.data?.data?.items ||
          userRes?.data?.data ||
          [];
          
        // LEAVE TYPES
        const leaveTypesData =
          leaveTypeRes?.data?.data ||
          leaveTypeRes?.data ||
          [];

        setUsers(Array.isArray(usersData) ? usersData : []);
        setLeaveTypes(Array.isArray(leaveTypesData) ? leaveTypesData : []);
      } catch (error) {
        console.error("Failed to fetch users or leave types", error);
        setUsers([]);
        setLeaveTypes([]);
      }
    };

    fetchData();
  }, []);

  const handleAssign = async () => {
    if (!userId || !leaveTypeId || totalLeaves === "") {
       Swal.fire({
        icon: "warning",
        title: "Missing Data",
        text: "Please fill all fields",
        confirmButtonColor: "#f59e0b",
        customClass: { popup: 'rounded-xl' }
      });
      return;
    }

    try {
      setLoading(true);

      await leaveEntitlementApi.assign({
        userId,
        leave_type_id: leaveTypeId,
        total_leaves: Number(totalLeaves),
      });

      await Swal.fire({
        icon: "success",
        title: "Success",
        text: "Leave assigned successfully",
        timer: 1500,
        showConfirmButton: false, 
        customClass: { popup: 'rounded-xl' }
      });
      onSuccess();
      onClose();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to assign leave",
        confirmButtonColor: "#ef4444",
        customClass: { popup: 'rounded-xl' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 bg-gray-900/50 bg-opacity-75 transition-opacity backdrop-blur-sm" 
          aria-hidden="true"
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-md w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-bold text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Assign Leave
            </h3>
            <button 
              onClick={onClose}
              className="text-indigo-100 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-5">
            {/* Employee */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Employee</label>
              <div className="relative group">
                <Briefcase className="absolute left-3.5 top-2.5 h-5 w-5 text-gray-400 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
                <select
                  className="w-full pl-11 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm appearance-none cursor-pointer text-gray-900"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                >
                  <option value="">Select Employee</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.fullName}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3.5 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
              {users.length === 0 && (
                <p className="text-xs text-amber-500 mt-1 ml-1">No employees found.</p>
              )}
            </div>

            {/* Leave Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Leave Type</label>
              <div className="relative group">
                <FileText className="absolute left-3.5 top-2.5 h-5 w-5 text-gray-400 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
                <select
                  className="w-full pl-11 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm appearance-none cursor-pointer text-gray-900"
                  value={leaveTypeId}
                  onChange={(e) => setLeaveTypeId(e.target.value)}
                >
                  <option value="">Select Leave Type</option>
                  {leaveTypes.map((lt) => (
                    <option key={lt.id} value={lt.id}>
                      {lt.type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3.5 top-2.5 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Total Leaves */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Total Leaves</label>
              <div className="relative group">
                <Hash className="absolute left-3.5 top-2.5 h-5 w-5 text-gray-400 pointer-events-none group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="number"
                  className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm text-gray-900"
                  placeholder="e.g. 12"
                  value={totalLeaves}
                  onChange={(e) =>
                    setTotalLeaves(
                      e.target.value === "" ? "" : Number(e.target.value)
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
             <button
              onClick={onClose}
              className="px-4 py-2 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-white hover:border-gray-300 transition-all shadow-sm"
            >
              Cancel
            </button>

            <button
              onClick={handleAssign}
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5 disabled:opacity-70 transition-all flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Assigning...
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  Assign
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
