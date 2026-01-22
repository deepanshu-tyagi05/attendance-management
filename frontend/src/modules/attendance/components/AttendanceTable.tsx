
import type { Attendance } from "../types/attendance.types";
import { useState } from "react";
import { format } from "date-fns";
import { 
  CalendarIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  DocumentIcon, 
  ChevronUpIcon, 
  ChevronDownIcon 
} from "@heroicons/react/24/outline";
import ViewModal from "./ViewModal";
import { useAuth } from "../../../providers/AuthProvider";

interface Props {
  data: Attendance[];
  isLoading?: boolean;
  userid?: string;  
}

export default function AttendanceTable({ data, isLoading = false }: Props) {
  const [sortField, setSortField] = useState<keyof Attendance | null>("createdAt");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PRESENT" | "ABSENT">("ALL");
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);

  const { user } = useAuth();
  

  // Filter data based on status
  const filteredData = statusFilter === "ALL" 
    ? data 
    : data.filter(att => att.status === statusFilter);

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortField) return 0;
    
    const aValue = a[sortField];
    const bValue = b[sortField];
    
    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;
    
    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Handle sorting
  const handleSort = (field: keyof Attendance) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const LocationStatus = (status?: "INSIDE_OFFICE" | "OUTSIDE_OFFICE") => {
    if (status === "INSIDE_OFFICE") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
           <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
           Inside Office
        </span>
      );
    }

    if (status === "OUTSIDE_OFFICE") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-700 border border-amber-200">
           <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
           Outside Office
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-gray-50 text-gray-600 border border-gray-200">
        N/A
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* Header and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <div className="p-2 bg-indigo-50 rounded-lg">
               <CalendarIcon className="h-5 w-5 text-indigo-600" />
            </div>
            Attendance History
          </h2>
          <p className="text-sm text-gray-500 mt-1 ml-11">
             Track daily attendance and location
          </p>
        </div>
        
        {/* Status filter */}
        <div className="flex bg-gray-100/50 p-1 rounded-lg border border-gray-200 w-full sm:w-auto">
            <button
              onClick={() => setStatusFilter("ALL")}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                statusFilter === "ALL"
                  ? "bg-white text-gray-900 shadow-sm ring-1 ring-black/5"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter("PRESENT")}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                statusFilter === "PRESENT"
                  ? "bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-500/20"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
              }`}
            >
              Present
            </button>
            <button
              onClick={() => setStatusFilter("ABSENT")}
              className={`flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                statusFilter === "ABSENT"
                  ? "bg-rose-50 text-rose-700 shadow-sm ring-1 ring-rose-500/20"
                  : "text-gray-500 hover:text-gray-700 hover:bg-gray-200/50"
              }`}
            >
              Absent
            </button>
        </div>
      </div>

      {/* Content Area - TABLE for Desktop, CARDS for Mobile */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Loading State */}
        {isLoading ? (
             <div className="p-8">
               <div className="space-y-4">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="flex justify-between items-center animate-pulse">
                     <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                     <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                     <div className="h-4 bg-gray-200 rounded w-1/6"></div>
                   </div>
                 ))}
               </div>
             </div>
          ) : sortedData.length === 0 ? (
             <div className="flex flex-col items-center justify-center text-center p-12">
                <div className="bg-gray-50 p-4 rounded-full mb-4">
                  <DocumentIcon className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No attendance records</h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto">
                  {statusFilter !== "ALL" 
                    ? `No records found for ${statusFilter.toLowerCase()} status.`
                    : "You haven't marked any attendance yet."
                  }
                </p>
             </div>
          ) : (
            <>
              {/* Desktop Table View (Hidden on mobile) */}
              <div className="hidden md:block overflow-x-auto">
                 <table className="w-full">
                    <thead className="bg-gray-50/50 border-b border-gray-200">
                      <tr>
                        <th 
                          className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => handleSort("createdAt")}
                        >
                          <div className="flex items-center gap-1 group">
                            Date
                            {sortField === "createdAt" ? (
                              sortDirection === "asc" ? <ChevronUpIcon className="h-3.5 w-3.5" /> : <ChevronDownIcon className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDownIcon className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-400" />
                            )}
                          </div>
                        </th>
                        <th 
                          className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                          onClick={() => handleSort("status")}
                        >
                          <div className="flex items-center justify-center gap-1 group">
                            Status
                            {sortField === "status" ? (
                               sortDirection === "asc" ? <ChevronUpIcon className="h-3.5 w-3.5" /> : <ChevronDownIcon className="h-3.5 w-3.5" />
                            ) : (
                               <ChevronDownIcon className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-400" />
                            )}
                          </div>
                        </th>
                        <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Location Status
                        </th>
                         <th className="px-6 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
                          Proof
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                      {sortedData.map((att) => (
                        <tr key={att.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col">
                               <span className="text-sm font-semibold text-gray-900">
                                 {format(new Date(att.createdAt), "MMM dd, yyyy")}
                               </span>
                               <span className="text-xs text-gray-500">
                                 {format(new Date(att.createdAt), "EEEE")}
                               </span>
                            </div>
                          </td>
                           <td className="px-6 py-4 whitespace-nowrap text-center">
                            <span
                              className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${
                                att.status === "PRESENT"
                                  ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                  : "bg-rose-50 text-rose-700 ring-rose-600/20"
                              }`}
                            >
                              {att.status === "PRESENT" ? (
                                <CheckCircleIcon className="h-3.5 w-3.5 mr-1.5" />
                              ) : (
                                <XCircleIcon className="h-3.5 w-3.5 mr-1.5" />
                              )}
                              {att.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                             {LocationStatus(att.locationStatus)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                              {att.imagePath ? (
                                <button
                                  onClick={() => setSelectedAttendance(att)}
                                  className="text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded text-xs font-medium transition-colors shadow-sm"
                                >
                                  View Image
                                </button>
                              ) : (
                                <span className="text-gray-300 text-sm">—</span>
                              )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                 </table>
              </div>

              {/* Mobile Card View (Shown on mobile) */}
              <div className="md:hidden divide-y divide-gray-100">
                 {sortedData.map((att) => (
                   <div key={att.id} className="p-4 space-y-3">
                      <div className="flex justify-between items-start">
                         <div>
                            <div className="font-semibold text-gray-900">
                               {format(new Date(att.createdAt), "MMMM dd, yyyy")}
                            </div>
                            <div className="text-xs text-gray-500">
                               {format(new Date(att.createdAt), "EEEE • h:mm a")}
                            </div>
                         </div>
                         <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${
                              att.status === "PRESENT"
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                : "bg-rose-50 text-rose-700 ring-rose-600/20"
                            }`}
                          >
                            {att.status === "PRESENT" ? (
                              <CheckCircleIcon className="h-3.5 w-3.5 mr-1" />
                            ) : (
                              <XCircleIcon className="h-3.5 w-3.5 mr-1" />
                            )}
                            {att.status}
                          </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-sm">
                         <div className="bg-gray-50 p-2 rounded-lg">
                            <div className="text-xs text-gray-500 mb-1">Status</div>
                            {LocationStatus(att.locationStatus)}
                         </div>
                         <div className="bg-gray-50 p-2 rounded-lg flex flex-col justify-center items-start">
                             <div className="text-xs text-gray-500 mb-1">Proof</div>
                             {att.imagePath ? (
                                <button
                                  onClick={() => setSelectedAttendance(att)}
                                  className="text-indigo-600 font-medium text-xs hover:underline flex items-center gap-1"
                                >
                                  <DocumentIcon className="h-3.5 w-3.5" /> View Image
                                </button>
                              ) : (
                                <span className="text-gray-400 text-xs">No image</span>
                              )}
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
            </>
          )}
      </div>

       {/* Footer with summary */}
      {sortedData.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
          <div className="text-gray-500">
            Showing <span className="font-bold text-gray-900">{sortedData.length}</span> records
          </div>
          <div className="flex gap-6">
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span className="text-gray-600">Present: <span className="font-bold text-gray-900">{data.filter(att => att.status === "PRESENT").length}</span></span>
             </div>
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                <span className="text-gray-600">Absent: <span className="font-bold text-gray-900">{data.filter(att => att.status === "ABSENT").length}</span></span>
             </div>
          </div>
        </div>
      )}

      {selectedAttendance && (
        <ViewModal
          attendance={selectedAttendance}
          userName={user?.fullName || "User"}
          onClose={() => setSelectedAttendance(null)}
        />
      )}
    </div>
  );
}