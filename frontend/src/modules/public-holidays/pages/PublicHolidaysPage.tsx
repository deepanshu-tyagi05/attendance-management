import { useEffect, useState } from "react";
import { publicHolidaysApi } from "../api/publicHolidays.api";
import type { PublicHoliday } from "../types/publicHolidays.types";
import PublicHolidayTable from "../components/PublicHolidaysTable";
import PublicHolidayModal from "../components/PublicHolidaysModal";
import Swal from "sweetalert2";
import { useAuth } from "../../../providers/AuthProvider";
import { Plus, Loader2 } from "lucide-react";

export default function PublicHolidayPage() {
  const { user } = useAuth();
  const isAdmin = user?.accountType === "ADMIN";

  const [holidays, setHolidays] = useState<PublicHoliday[]>([]);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [selectedHoliday, setSelectedHoliday] =
    useState<PublicHoliday | null>(null);

  const fetchHolidays = async () => {
    setLoading(true);
    try {
      const res = await publicHolidaysApi.getAll({
        page: 1,
        perPage: 20,
      });

      setHolidays(res.data?.data?.items || []);
    } catch (err) {
      console.error("Failed to load holidays", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const handleDelete = async (id: string) => {
    if (!isAdmin) return;

    const confirm = await Swal.fire({
      title: "Delete holiday?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e11d48",
      confirmButtonText: "Yes, delete it!",
      customClass: {
        popup: "rounded-2xl",
        confirmButton: "px-4 py-2 rounded-lg",
        cancelButton: "px-4 py-2 rounded-lg"
      }
    });

    if (!confirm.isConfirmed) return;

    await publicHolidaysApi.delete(id);
    fetchHolidays();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
            Public Holidays
          </h1>
          <p className="text-gray-500 mt-1">
            Manage public holidays and special dates
          </p>
        </div>

        {/* ✅ Only ADMIN sees Add button */}
        {isAdmin && (
          <button
            onClick={() => {
              setSelectedHoliday(null);
              setOpenModal(true);
            }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-white shadow-lg shadow-indigo-500/30 bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Holiday
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border border-white/20">
          <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
          <p className="text-gray-500 font-medium">Loading holidays...</p>
        </div>
      ) : (
        <PublicHolidayTable
          data={holidays}
          onEdit={
            isAdmin
              ? (holiday) => {
                  setSelectedHoliday(holiday);
                  setOpenModal(true);
                }
              : undefined
          }
          onDelete={isAdmin ? handleDelete : undefined}
        />
      )}

      {/* ✅ Modal only available to ADMIN */}
      {isAdmin && openModal && (
        <PublicHolidayModal
          holiday={selectedHoliday}
          onClose={() => setOpenModal(false)}
          onSuccess={fetchHolidays}
        />
      )}
    </div>
  );
}
