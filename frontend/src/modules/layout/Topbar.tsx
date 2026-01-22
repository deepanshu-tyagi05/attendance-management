import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../providers/AuthProvider";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { ChevronDown, Menu, User, LogOut, Settings, Bell } from "lucide-react";

const pathTitleMap: Record<string, string> = {
  "/dashboard": "Overview",
  "/attendance": "Mark Attendance",
  "/my-attendance": "Attendance History",
  "/employees": "Employee Directory",
  "/profile": "Account Settings",
  "/apply-leave": "New Leave Request",
  "/my-leaves": "My Leave History",
  "/admin/dashboard": "Admin Overview",
  "/admin/leave-types": "Leave Configuration",
  "/admin/leave-entitlements": "Entitlement Management",
  "/admin/public-holidays": "Holiday Calendar",
  "/admin/employee": "Staff Records",
  "/admin/leave-requests": "Approval Queue",
};

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [displayName, setDisplayName] = useState("User");
  const [firstLetter, setFirstLetter] = useState("U");

  const title = pathTitleMap[location.pathname] || "Dashboard";

  useEffect(() => {
    if (!user) return;

    const name =
      user.fullName?.trim() ||
      user.email?.split("@")[0] ||
      "User";

    setDisplayName(name.charAt(0).toUpperCase() + name.slice(1));
    setFirstLetter(name.charAt(0).toUpperCase());
  }, [user]);

  const handleLogout = async () => {
    setOpen(false);
    const result = await Swal.fire({
      title: "Confirm Sign Out",
      text: "Are you sure you want to end your current session?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sign Out",
      cancelButtonText: "Cancel",
      customClass: {
        popup: "rounded-3xl border border-gray-100",
        confirmButton: "bg-rose-600 px-6 py-2.5 rounded-xl font-bold",
        cancelButton: "bg-gray-100 text-gray-900 px-6 py-2.5 rounded-xl font-bold ml-2",
      },
      buttonsStyling: false,
    });

    if (result.isConfirmed) {
      logout();
      navigate("/");
    }
  };

  return (
    <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-white/20 px-6 sm:px-10 flex items-center justify-between sticky top-0 z-40 transition-all duration-300">
      <div className="flex items-center gap-6">
        <button
          onClick={onMenuClick}
          className="p-2.5 -ml-2 rounded-2xl text-gray-500 hover:bg-white hover:text-indigo-600 hover:shadow-lg lg:hidden transition-all active:scale-95"
        >
          <Menu size={24} />
        </button>
        
        <div className="flex flex-col">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-none">{title}</h2>
          <div className="hidden sm:flex items-center gap-2 mt-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">System Active</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications placeholder */}
        <button className="hidden sm:flex p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-white hover:shadow-sm rounded-2xl transition-all relative group">
          <Bell size={20} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white group-hover:animate-ping" />
        </button>

        {/* USER DROPDOWN */}
        {isAuthenticated && (
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className={`flex items-center gap-3 pl-2 pr-4 py-2 rounded-2xl transition-all duration-300 ${
                open ? "bg-white shadow-xl ring-1 ring-black/5" : "hover:bg-white hover:shadow-lg"
              }`}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center font-black text-sm shadow-indigo-500/20 shadow-lg ring-2 ring-white transition-transform group-hover:scale-110">
                  {firstLetter}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
              </div>
              <div className="hidden sm:flex flex-col items-start leading-none text-left">
                <span className="font-black text-sm text-gray-900 tracking-tight">
                  {displayName}
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">
                  {user?.accountType || "Employee"}
                </span>
              </div>
              <ChevronDown size={14} className={`text-gray-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
                <div className="absolute right-0 mt-3 w-64 bg-white/90 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl py-3 z-50 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
                  <div className="px-5 py-3 mb-2 border-b border-gray-100/50">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">Signed in as</p>
                    <p className="text-sm font-black text-gray-900 truncate tracking-tight">{user?.email}</p>
                  </div>
                  
                  <div className="px-2 space-y-1">
                    <button
                      onClick={() => {
                        navigate("/profile");
                        setOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 rounded-2xl flex items-center gap-3 transition-all group"
                    >
                      <User size={18} className="text-gray-400 group-hover:text-indigo-500" />
                      My Profile
                    </button>
                    <button
                      onClick={() => setOpen(false)}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-gray-600 hover:bg-slate-50 hover:text-slate-900 rounded-2xl flex items-center gap-3 transition-all group"
                    >
                      <Settings size={18} className="text-gray-400 group-hover:text-slate-900" />
                      Settings
                    </button>
                    
                    <div className="px-3 py-2">
                       <div className="h-px bg-gray-100" />
                    </div>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-2xl flex items-center gap-3 transition-all group"
                    >
                      <LogOut size={18} className="text-rose-400 group-hover:text-rose-600" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
