import { useAuth } from "../../../providers/AuthProvider";
import { User, Mail, Shield, Activity, Camera } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="flex items-center justify-center p-6 text-gray-500">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="space-y-6">
       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            My Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your account details and view your role
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Banner/Header Background */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-violet-600 relative">
           <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="px-6 pb-8">
           {/* Avatar Section */}
          <div className="relative -mt-12 mb-6 flex flex-col sm:flex-row items-center sm:items-end gap-4">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full bg-white p-1 shadow-lg">
                <div className="w-full h-full rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-700">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
              </div>
              <button className="absolute bottom-0 right-0 p-1.5 bg-gray-900 text-white rounded-full border-2 border-white hover:bg-gray-800 transition-colors shadow-sm">
                 <Camera className="w-4 h-4" />
              </button>
            </div>
            
            <div className="text-center sm:text-left flex-1 pb-1">
               <h2 className="text-2xl font-bold text-gray-900">{user.fullName}</h2>
               <p className="text-gray-500 flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                 <Mail className="w-4 h-4" />
                 {user.email}
               </p>
            </div>

            <div className="flex gap-3">
               <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
                 Edit Profile
               </button>
            </div>
          </div>
          
          <div className="border-t border-gray-100 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-indigo-100 transition-colors">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-base font-semibold text-gray-900 mt-0.5">{user.fullName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-indigo-100 transition-colors">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-base font-semibold text-gray-900 mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-indigo-100 transition-colors">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Role & Permissions</p>
                  <p className="text-base font-semibold text-gray-900 mt-0.5 flex items-center gap-2">
                    {user.accountType === "ADMIN" ? "Administrator" : "Employee"}
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-100 text-indigo-800">
                      {user.accountType}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50/50 border border-gray-100 hover:border-indigo-100 transition-colors">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">Account Status</p>
                  <div className="mt-0.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Active Account
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
