import { CheckCircle, XCircle } from "lucide-react";
import Swal from "sweetalert2";
import { leaveApi } from "../api/leave.api";

interface Props {
  requestId: string;
  onSuccess: () => void;
}

export default function ApproveRejectActions({ requestId, onSuccess }: Props) {
  const handleAction = async (status: "APPROVED" | "REJECTED") => {
    const actionText = status === "APPROVED" ? "Approve" : "Reject";
    const actionColor = status === "APPROVED" ? "#10b981" : "#ef4444"; // Emerald-500 or Red-500

    const result = await Swal.fire({
      title: `Are you sure?`,
      text: `Do you want to ${actionText.toLowerCase()} this leave request?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: actionColor,
      cancelButtonColor: "#6b7280",
      confirmButtonText: `Yes, ${actionText} it!`,
      customClass: {
        popup: "rounded-xl",
        confirmButton: "px-4 py-2 rounded-lg font-medium",
        cancelButton: "px-4 py-2 rounded-lg font-medium",
      },
    });

    if (result.isConfirmed) {
      try {
        await leaveApi.updateLeaveStatus({
          id: requestId,
          request_status: status,
        });
        await Swal.fire({
          title: `${actionText}d!`,
          text: `The leave request has been ${actionText.toLowerCase()}d.`,
          icon: "success",
          confirmButtonColor: "#4f46e5",
          timer: 1500,
          showConfirmButton: false,
          customClass: { popup: "rounded-xl" },
        });
        onSuccess();
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong.",
          icon: "error",
          confirmButtonColor: "#ef4444",
          customClass: { popup: "rounded-xl" },
        });
      }
    }
  };

  return (
    <div className="flex gap-2 justify-center">
      <button
        onClick={() => handleAction("APPROVED")}
        className="p-1.5 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 transition-colors border border-emerald-200"
        title="Approve"
      >
        <CheckCircle className="w-5 h-5" />
      </button>
      <button
        onClick={() => handleAction("REJECTED")}
        className="p-1.5 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors border border-rose-200"
        title="Reject"
      >
        <XCircle className="w-5 h-5" />
      </button>
    </div>
  );
}