import { useEffect, useState } from "react";
import { leaveEntitlementApi } from "../api/leaveEntitlement.api";
import LeaveBalanceCards from "../components/LeaveBalanceTable";
import type { LeaveEntitlement } from "../types/leaveEntitlement.types";
import { useAuth } from "../../../providers/AuthProvider";
import { Loader2 } from "lucide-react";

export default function LeaveBalancePage() {
  const { user } = useAuth();
  const [balances, setBalances] = useState<LeaveEntitlement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;

    fetchBalances(user.id);
  }, [user]);

  const fetchBalances = async (userId: string) => {
    try {
      setLoading(true);
      const res = await leaveEntitlementApi.getByUserId(userId);

      const data =
        res?.data ||
        [];

      setBalances(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load leave balances", error);
      setBalances([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* HEADER */}
      <div>
        <h1 className="text-4xl font-black bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
          My Leave Balance
        </h1>
        <p className="text-gray-500 mt-2 font-medium">Track your leave requests and available entitlements</p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 bg-white/40 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl">
           <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mb-4 transition-all" />
           <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Synchronizing Data...</p>
        </div>
      ) : (
        <LeaveBalanceCards balances={balances} />
      )}
    </div>
  );
}
