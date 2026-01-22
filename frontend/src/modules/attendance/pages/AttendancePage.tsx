import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { attendanceApi } from "../api/attendance.api";
import { useAuth } from "../../../providers/AuthProvider";
import AttendanceTable from "../components/AttendanceTable";
import type { Attendance } from "../types/attendance.types";
export default function AttendancePage() {
  const { user } = useAuth();
  const { id } = useParams(); // employee id (admin)
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);

  // IMPORTANT: decide whose attendance to load
  const targetUserId = id || user?.id;

  const fetchAttendance = async () => {
    if (!targetUserId) return;

    try {
      setLoading(true);

      const res = await attendanceApi.getMyAttendance(targetUserId);

      const list =
        res.data?.data?.items ||
        res.data?.data ||
        res.data ||
        [];

      setAttendance(list);
    } catch (err) {
      console.error("Failed to load attendance", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance();
  }, [targetUserId]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
            {id ? "Employee Attendance" : "My Attendance"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {id ? "View attendance history for this employee" : "View your personal attendance history"}
          </p>
        </div>
      </div>
     
      <AttendanceTable
        data={attendance}
        isLoading={loading}
        userid={targetUserId}   
      />
    </div>
  );
}
