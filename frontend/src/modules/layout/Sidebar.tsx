import { Link, useLocation } from "react-router-dom";
import { LogOut, Home, Calendar, Camera, Users, ChevronRight, ClipboardList, X, ShieldCheck, UserCircle } from "lucide-react";
import { useAuth } from "../../providers/AuthProvider";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { logout, user } = useAuth();
  const location = useLocation();
  const isAdmin = user?.accountType === "ADMIN";

  const isActive = (path: string) => location.pathname === path || (path !== "/" && location.pathname.startsWith(path));

  const NavItem = ({ to, icon: Icon, children }: { to: string; icon: any; children: React.ReactNode }) => {
    const active = isActive(to);
    return (
      <Link
        to={to}
        onClick={() => window.innerWidth < 1024 && onClose()}
        className={`group flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
          active
            ? "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30"
            : "text-slate-500 hover:bg-slate-50 hover:text-indigo-600"
        }`}
      >
        <div className={`transition-transform duration-300 ${active ? "scale-110" : "group-hover:scale-110"}`}>
          <Icon size={20} className={active ? "text-white" : "text-slate-400 group-hover:text-indigo-500"} />
        </div>
        <span className="flex-1">{children}</span>
        {active && <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm animate-pulse" />}
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 lg:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      <div 
        className={`fixed inset-y-0 left-0 z-30 w-72 bg-white/80 backdrop-blur-xl border-r border-white/20 transform transition-transform duration-500 ease-out lg:translate-x-0 lg:static lg:h-screen lg:inset-auto flex flex-col shadow-2xl lg:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* TOP HEADER */}
          <div className="h-20 flex items-center justify-between px-8 border-b border-gray-100/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/40">
                {isAdmin ? <ShieldCheck className="text-white w-6 h-6" /> : <UserCircle className="text-white w-6 h-6" />}
              </div>
              <h1 className="text-xl font-black bg-linear-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent tracking-tight">
                {isAdmin ? "Admin Console" : "Employee Portal"}
              </h1>
            </div>
            <button 
              onClick={onClose} 
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* SCROLLABLE NAV */}
          <div className="flex-1 overflow-y-auto py-8 px-6 space-y-2 custom-scrollbar">
            {/* DASHBOARD */}
            <NavItem to={isAdmin ? "/admin/dashboard" : "/dashboard"} icon={Home}>
              Overview
            </NavItem>

            {/* ================= ADMIN MENU ================= */}
            {isAdmin ? (
              <div className="space-y-6 mt-8">
                <div>
                  <div className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
                    Management
                  </div>
                  <div className="space-y-1">
                    <NavItem to="/admin/public-holidays" icon={Users}>Public Holidays</NavItem>
                    <NavItem to="/admin/employee" icon={Users}>Employees</NavItem>
                    <NavItem to="/admin/leave-types" icon={Calendar}>Leave Types</NavItem>
                    <NavItem to="/admin/leave-requests" icon={ClipboardList}>Leaves Approval</NavItem>
                    <NavItem to="/admin/leave-entitlements" icon={Calendar}>Leave Entitlements</NavItem>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6 mt-8">
                <div>
                  <div className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
                    Personal
                  </div>
                  <div className="space-y-1">
                    <NavItem to="/my-attendance" icon={Camera}>My Attendance</NavItem>
                    <NavItem to="/attendance" icon={Camera}>Mark Attendance</NavItem>
                    <NavItem to="/leave-balance" icon={Calendar}>Leave Balance</NavItem>
                    <NavItem to="/public-holidays" icon={Users}>Public Holidays</NavItem>
                    <NavItem to="/apply-leave" icon={Calendar}>Apply Leave</NavItem>
                    <NavItem to="/my-leaves" icon={Calendar}>My Leaves</NavItem>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* FOOTER PROFILE */}
          <div className="p-6 border-t border-gray-100/50 bg-gray-50/30">
            <Link to="/profile" className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 group relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center font-black text-lg shadow-lg ring-4 ring-white">
                  {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
                </div>
                 <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-white shadow-sm animate-pulse"></div>
              </div>
              <div className="flex-1 min-w-0 z-10">
                <p className="text-sm font-black text-gray-900 truncate">
                  {user?.fullName || "User"}
                </p>
                <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">Account Settings</p>
              </div>
              <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all z-10" />
            </Link>

            <button
              onClick={logout}
              className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-white border border-gray-100 hover:bg-rose-50 hover:border-rose-100 hover:text-rose-600 rounded-2xl text-slate-500 text-sm font-bold transition-all shadow-sm hover:shadow-lg active:scale-95"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
