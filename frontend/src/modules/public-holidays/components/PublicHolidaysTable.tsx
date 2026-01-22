import type { PublicHoliday } from "../types/publicHolidays.types";
import { Edit2, Trash2, CalendarCheck, Calendar } from "lucide-react";

interface Props {
  data: PublicHoliday[];
  isAdmin?: boolean;
  onEdit?: (holiday: PublicHoliday) => void;
  onDelete?: (id: string) => void;
}

export default function PublicHolidayTable({
  data,
  isAdmin = false,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Holiday Name
              </th>
              {isAdmin && (
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={isAdmin ? 3 : 2}
                  className="px-6 py-12 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="p-3 bg-gray-50 rounded-full">
                      <CalendarCheck className="w-6 h-6 text-gray-400" />
                    </div>
                    <p className="font-medium">No holidays found</p>
                    <p className="text-sm text-gray-400">Add holidays to see them listed here.</p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((holiday) => (
                <tr 
                  key={holiday.id} 
                  className="group hover:bg-gray-50/80 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                        <Calendar className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-gray-700">
                        {new Date(holiday.date).toLocaleDateString(undefined, {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-3 py-1 rounded-full text-sm font-medium bg-purple-50 text-purple-700 border border-purple-100">
                      {holiday.name || "Public Holiday"}
                    </span>
                  </td>

                  {isAdmin && (
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-2">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(holiday)}
                            className="p-2 rounded-lg text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
                            title="Edit Holiday"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        )}

                        {onDelete && (
                          <button
                            onClick={() => onDelete(holiday.id)}
                            className="p-2 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
                            title="Delete Holiday"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
