import { useEffect, useState } from "react";
import { leaveTypeApi } from "../api/leaveType.api";
import type{ LeaveType } from "../types/leavetype.types";
import LeaveTypeTable from "../components/LeaveTypeTable";
import AddEditLeaveTypeModal from "../components/AddEditLeaveTypeModal";
import { Plus } from "lucide-react";

export default function AdminLeaveTypesPage() {
  const [leaveTypes, setLeaveTypes] = useState<LeaveType[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<LeaveType | undefined>();

  const fetchLeaveTypes = async () => {
    const res = await leaveTypeApi.getAll();
    // support responses like { data: LeaveType[] } or { data: { data: LeaveType[] } }
    const data = (res as any)?.data?.data ?? (res as any)?.data ?? [];
    setLeaveTypes(data);
  };

  useEffect(() => {
    fetchLeaveTypes();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
             Leave Types
          </h1>
          <p className="text-gray-500 mt-1">Configure available leave types for employees</p>
        </div>

        <button
          onClick={() => {
            setEditData(undefined);
            setShowModal(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Leave Type
        </button>
      </div>

      <LeaveTypeTable
        data={leaveTypes}
        onEdit={(lt) => {
          setEditData(lt);
          setShowModal(true);
        }}
      />

      {showModal && (
        <AddEditLeaveTypeModal
        //   initialdata={editData}
          {...({ onClose: () => setShowModal(false), onSuccess: fetchLeaveTypes } as any)}
        />
      )}
    </div>
  );
}
