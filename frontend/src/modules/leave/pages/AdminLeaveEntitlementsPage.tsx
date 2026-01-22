import { useEffect, useState } from "react";
import { employeeApi } from "../../employee/api/employee.api";
import EntitlementTable from "../components/EntitilementTable";
import AssignLeaveModal from "../components/AssignLeaveModal";
import { 
  Plus, 
  User, 
  Mail, 
  ChevronRight, 
  Loader2, 
  Users 
} from "lucide-react";

export default function AdminLeaveEntitlementsPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch ONLY users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await employeeApi.getAll();

      const userList =
        res?.data?.data?.items ||
        res?.data?.items ||
        [];

      setUsers(userList);
    } catch (err) {
      console.error("Failed to fetch users", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
        <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
            Leave Entitlements
          </h1>
          <p className="text-gray-500 mt-1">
            Manage and assign leave balances for employees
          </p>
        </div>

        {!selectedUser && (
          <button
            onClick={() => setShowModal(true)}
             className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" />
            Assign Leave
          </button>
        )}
      </div>

      {/* USERS TABLE */}
      {!selectedUser && (
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
          {loading ? (
             <div className="flex flex-col items-center justify-center py-20">
               <Loader2 className="w-10 h-10 text-teal-500 animate-spin mb-4" />
               <p className="text-gray-500 font-medium">Loading employees...</p>
             </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-50">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-6 py-12 text-center text-gray-500">
                         <div className="flex flex-col items-center gap-3">
                           <div className="p-3 bg-gray-50 rounded-full">
                             <Users className="w-6 h-6 text-gray-400" />
                           </div>
                           <p className="font-medium">No employees found</p>
                         </div>
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr 
                        key={user.id} 
                        className="group hover:bg-gray-50/80 transition-colors cursor-pointer"
                        onClick={() => setSelectedUser(user)}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-teal-100 to-emerald-100 flex items-center justify-center text-teal-700 font-semibold text-lg">
                              {user.fullName?.charAt(0) || user.name?.charAt(0) || <User className="w-5 h-5"/>}
                            </div>
                            <span className="font-medium text-gray-900 group-hover:text-teal-700 transition-colors">
                              {user.fullName || user.name}
                            </span>
                          </div>
                        </td>
                        
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-gray-500">
                            <Mail className="w-4 h-4 text-gray-400" />
                            {user.email}
                          </div>
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <button
                            className="text-teal-600 hover:text-teal-800 font-medium inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedUser(user);
                            }}
                          >
                            View Entitlements
                            <ChevronRight className="w-4 h-4" />
                          </button>
                          <ChevronRight className="w-5 h-5 text-gray-300 md:hidden ml-auto" />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ENTITLEMENT TABLE */}
      {selectedUser && (
        <div className="animate-in slide-in-from-right-8 duration-300">
           <EntitlementTable
            user={selectedUser}
            onBack={() => setSelectedUser(null)}
          />
        </div>
      )}

      {/* ASSIGN MODAL */}
      {showModal && (
        <AssignLeaveModal
          users={users}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            // refresh list if needed
          }}
        />
      )}
    </div>
  );
}
