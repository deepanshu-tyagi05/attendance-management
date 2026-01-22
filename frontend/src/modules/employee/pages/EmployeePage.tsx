import { useEffect, useState } from "react";
import { employeeApi } from "../api/employee.api";
import type { user as USER } from "../types/employee.types";

import EmployeeTable from "../components/EmployeeTable";
import AddEmployeeModal from "../components/AddEmployeeModal";
import { Plus, Loader2 } from "lucide-react";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<USER[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔥 FETCH FROM BACKEND
  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const res = await employeeApi.getAll();

      const list = res.data.data.items || [];

      // 🔥 MAP BACKEND → FRONTEND TYPE
      const mappedEmployees: USER[] = list.map((u: any) => ({
        id: u.id,
        name: u.fullName,
        email: u.email,
        role: u.accountType,
        status: u.isActive ? "Active" : "Inactive",
        createdAt: u.createdAt,
      }));

      setEmployees(mappedEmployees);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    } finally {
      setLoading(false);
    }
  };

  // INITIAL LOAD
  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
           <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
             Employees
          </h1>
          <p className="text-gray-500 mt-1">Manage employee accounts and roles</p>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Employee
        </button>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
          <p className="text-gray-500 font-medium">Loading employees...</p>
        </div>
      ) : (
        <EmployeeTable data={employees} />
      )}

      {/* ADD EMPLOYEE MODAL */}
      {showAdd && (
        <AddEmployeeModal
          onClose={() => setShowAdd(false)}
          onSuccess={() => {
            setShowAdd(false);
            fetchEmployees(); // 🔥 REFRESH TABLE AFTER ADD
          }}
        />
      )}
    </div>
  );
}
