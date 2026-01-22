import LoginForm from "../components/LoginForm";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../providers/AuthProvider";
import { useEffect } from "react";

const LoginPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Redirect after successful login
  useEffect(() => {
    if (!user) return;

    if (user.accountType === "ADMIN") {
      navigate("/admin/dashboard", { replace: true });
    } else {
      navigate("/dashboard", { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex selection:bg-indigo-100 selection:text-indigo-900">
      {/* LEFT SECTION - PRMIUM GRADIENT */}
      <div className="hidden lg:flex w-[55%] bg-linear-to-br from-indigo-700 via-indigo-800 to-violet-900 
                      items-center justify-center text-white px-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-400 rounded-full blur-[120px]" />
        </div>

        <div className="text-center max-w-lg z-10 animate-in fade-in slide-in-from-left-8 duration-700">
          <img
            src="/Aeologic-icon.png"
            alt="Aeologic"
            className="mx-auto mb-10 w-64 drop-shadow-2xl"
          />

          <h1 className="text-5xl font-black mb-6 tracking-tighter leading-tight">
            Elevate Your <span className="text-indigo-200">Workforce</span>
          </h1>

          <p className="text-xl font-medium text-indigo-50/80 leading-relaxed max-w-md mx-auto">
            Experience the future of attendance management. Precision, simplicity, and efficiency in one platform.
          </p>

          <div className="mt-12 flex justify-center gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/30" />
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SECTION - GLASSMORPHISM */}
      <div className="w-full lg:w-[45%] flex items-center justify-center bg-slate-50 relative px-6 py-12">
        <div className="absolute inset-0 bg-linear-to-tr from-indigo-50/50 to-transparent pointer-events-none" />
        
        <div className="bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-[2.5rem] border border-white p-8 sm:p-12 w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-500">
          {/* Mobile Logo */}
          <div className="flex justify-center mb-10 lg:hidden focus-visible:outline-none">
            <img src="/Aeologic-icon.png" alt="Aeologic" className="h-16" />
          </div>

          {/* Title Section */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">System Access</h2>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mt-2">Enter your credentials</p>
          </div>

          {/* Login form */}
          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
