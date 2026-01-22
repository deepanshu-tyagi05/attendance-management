import {
  Users,
  Calendar,
  CheckCircle,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

interface Props {
  title: string;
  value: number;
  color: "indigo" | "emerald" | "green" | "rose";
  icon: "users" | "calendar" | "check" | "calendar-days";
}

export default function DashboardCard({
  title,
  value,
  color,
  icon,
}: Props) {
  const icons: Record<string, LucideIcon> = {
    users: Users,
    calendar: Calendar,
    check: CheckCircle,
    "calendar-days": CalendarDays,
  };

  const Icon = icons[icon];

  const colorMap: Record<string, { bg: string; icon: string; text: string }> = {
    indigo: { 
      bg: "bg-indigo-50 border-indigo-100", 
      icon: "bg-gradient-to-br from-indigo-500 to-indigo-600 text-white",
      text: "text-indigo-600"
    },
    emerald: { 
      bg: "bg-emerald-50 border-emerald-100", 
      icon: "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white",
      text: "text-emerald-600"
    },
    green: { 
      bg: "bg-green-50 border-green-100", 
      icon: "bg-gradient-to-br from-green-500 to-green-600 text-white",
      text: "text-green-600"
    },
    rose: { 
      bg: "bg-rose-50 border-rose-100", 
      icon: "bg-gradient-to-br from-rose-500 to-rose-600 text-white",
      text: "text-rose-600"
    },
  };

  const theme = colorMap[color];

  return (
    <div className="relative group bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest leading-none">
            {title}
          </p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-4xl font-black text-gray-900 tracking-tight">
              {value}
            </h3>
          </div>
        </div>

        <div className={`p-4 rounded-2xl shadow-lg transition-transform group-hover:scale-110 duration-500 ${theme.icon}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      
      {/* Decorative gradient overlay */}
      <div className={`absolute inset-x-0 bottom-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${theme.icon}`} />
    </div>
  );
}
