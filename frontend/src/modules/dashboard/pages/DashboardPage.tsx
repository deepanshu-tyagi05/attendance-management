import { format } from "date-fns";
import { useAuth } from "../../../providers/AuthProvider";
import DashboardCards from "../components/DashboardCards";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
            Activity Dashboard
          </h1>
          <p className="text-sm font-medium text-gray-500 mt-2">
            Welcome back, <span className="font-bold text-indigo-600">{user?.fullName || "User"}</span>! Here's your workspace overview.
          </p>
        </div>
        
        <div className="flex items-center gap-3 px-5 py-2.5 bg-white/80 backdrop-blur-xl rounded-2xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-black text-gray-700 tracking-wide uppercase">
            {format(new Date(), "EEEE, MMMM do, yyyy")}
          </span>
        </div>
      </div>

      <DashboardCards />
    </div>
  );
}
