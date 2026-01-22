import { useNavigate } from "react-router-dom";
import type { user as User } from "../types/employee.types";
import { format } from "date-fns";
import { Mail, Shield, Calendar, Users } from "lucide-react";

interface Props {
  data: User[];
}

export default function EmployeeTable({ data }: Props) {
  const navigate = useNavigate();

  const handleRowClick = (id: string) => {
    navigate(`/employee/${id}/attendance`);
  };

  if (data.length === 0) {
    return (
       <div className="flex flex-col items-center justify-center p-12 bg-white/80 backdrop-blur-xl rounded-2xl shadow-sm border border-white/20 text-center">
        <div className="p-4 bg-indigo-50 rounded-full mb-4">
          <Users className="w-8 h-8 text-indigo-400" />
        </div>
        <p className="text-gray-900 font-medium text-lg">No employees found</p>
        <p className="text-gray-500 text-sm mt-1">Get started by adding a new employee.</p>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* TABLE HEAD */}
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Joining Date
              </th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody className="divide-y divide-gray-50">
            {data.map((emp) => (
              <tr
                key={emp.id}
                onClick={() => handleRowClick(emp.id)}
                className="group hover:bg-gray-50/80 transition-colors cursor-pointer"
              >
                {/* Name */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-indigo-700 font-bold text-sm shadow-sm">
                      {emp.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {emp.name}
                    </span>
                  </div>
                </td>

                {/* Email */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {emp.email}
                  </div>
                </td>

                {/* Role */}
                <td className="px-6 py-4 text-center">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    emp.role === 'ADMIN' 
                      ? "bg-purple-50 text-purple-700 border-purple-100" 
                      : "bg-blue-50 text-blue-700 border-blue-100"
                  }`}>
                    <Shield className="w-3 h-3" />
                    {emp.role}
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4 text-center">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      emp.isActive
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                        : "bg-rose-50 text-rose-700 border-rose-100"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${emp.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    {emp.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                {/* Created At */}
                <td className="px-6 py-4 text-right whitespace-nowrap">
                   <div className="flex items-center justify-end gap-2 text-gray-500 text-sm">
                     <Calendar className="w-4 h-4 text-gray-400" />
                     {format(new Date(emp.createdAt), "MMM dd, yyyy")}
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
