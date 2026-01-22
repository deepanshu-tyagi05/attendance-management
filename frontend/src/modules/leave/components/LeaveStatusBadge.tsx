import type { LeaveStatus } from "../types/leave.types";

export default function LeaveStatusBadge({ status }: { status: LeaveStatus }) {
  const getStyle = (status: string) => {
    switch (status) {
      case "APPROVED":
      case "Approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "REJECTED":
      case "Rejected":
        return "bg-rose-50 text-rose-700 border-rose-200";
      case "PENDING":
      case "Pending":
      default:
        return "bg-amber-50 text-amber-700 border-amber-200";
    }
  };

  const getDotColor = (status: string) => {
    switch (status) {
      case "APPROVED":
      case "Approved":
        return "bg-emerald-500";
      case "REJECTED":
      case "Rejected":
        return "bg-rose-500";
      default:
        return "bg-amber-500";
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStyle(status)}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor(status)}`}></span>
      {status}
    </span>
  );
}
