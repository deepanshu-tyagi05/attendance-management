import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { authApi } from "../api/auth.api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle } from "lucide-react";

interface RegisterInputs {
  name: string;
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
}

const schema = yup.object({
  name: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid work email").required("Email is required"),

  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile number"),

  password: yup.string().min(6, "Password must be at least 6 characters").required("Password required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Identity confirmation required"),
});

export default function RegisterForm() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInputs>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: RegisterInputs) => {
    setApiError(null);
    try {
      await authApi.register({
        fullName: data.name,
        email: data.email,
        password: data.password,
        phone: data.mobile,
      });

      await Swal.fire({
        icon: "success",
        title: "Account Created",
        text: "Your professional profile is ready. Redirecting to login...",
        timer: 2000,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-3xl border border-emerald-100',
          title: 'font-black text-gray-900',
        }
      });

      navigate("/");
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Onboarding failed. Please check your data.";
      
      setApiError(message);

      Swal.fire({
        icon: "error",
        title: "Registration Denied",
        text: message,
        customClass: {
          popup: 'rounded-3xl border border-rose-100',
          confirmButton: 'bg-rose-600 px-8 py-2.5 rounded-xl font-bold',
        },
        buttonsStyling: false
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {apiError && (
        <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
          <p className="text-sm font-bold text-rose-600 leading-tight">{apiError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Full Name */}
        <div className="space-y-2 group">
          <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Legal Full Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
              <User className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              {...register("name")}
              type="text"
              placeholder="John Doe"
              className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 rounded-2xl text-gray-900 font-bold placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 ${
                errors.name ? "border-rose-100 focus:border-rose-500 focus:ring-rose-500/10" : "border-transparent focus:border-indigo-500"
              }`}
            />
          </div>
          {errors.name && (
            <p className="text-xs text-rose-500 ml-1 font-black uppercase tracking-wider animate-in fade-in duration-300">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div className="space-y-2 group">
          <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Mobile Identifier
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
              <Phone className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              {...register("mobile")}
              type="text"
              placeholder="9876543210"
              maxLength={10}
              className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 rounded-2xl text-gray-900 font-bold placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 ${
                errors.mobile ? "border-rose-100 focus:border-rose-500 focus:ring-rose-500/10" : "border-transparent focus:border-indigo-500"
              }`}
            />
          </div>
          {errors.mobile && (
            <p className="text-xs text-rose-500 ml-1 font-black uppercase tracking-wider animate-in fade-in duration-300">
              {errors.mobile.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2 group">
        <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">
          Professional Email
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
            <Mail className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
          </div>
          <input
            {...register("email")}
            type="email"
            placeholder="name@company.com"
            className={`block w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 rounded-2xl text-gray-900 font-bold placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 ${
              errors.email ? "border-rose-100 focus:border-rose-500 focus:ring-rose-500/10" : "border-transparent focus:border-indigo-500"
            }`}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-rose-500 ml-1 font-black uppercase tracking-wider animate-in fade-in duration-300">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Password */}
        <div className="space-y-2 group">
          <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Identity Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
              <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`block w-full pl-12 pr-12 py-3.5 bg-gray-50 border-2 rounded-2xl text-gray-900 font-bold placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 ${
                errors.password ? "border-rose-100 focus:border-rose-500 focus:ring-rose-500/10" : "border-transparent focus:border-indigo-500"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-indigo-600 focus:outline-none transition-all cursor-pointer"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-rose-500 ml-1 font-black uppercase tracking-wider animate-in fade-in duration-300">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="space-y-2 group">
          <label className="block text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">
            Verify Identity
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors">
              <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            </div>
            <input
              {...register("confirmPassword")}
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              className={`block w-full pl-12 pr-12 py-3.5 bg-gray-50 border-2 rounded-2xl text-gray-900 font-bold placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all duration-300 ${
                errors.confirmPassword ? "border-rose-100 focus:border-rose-500 focus:ring-rose-500/10" : "border-transparent focus:border-indigo-500"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-indigo-600 focus:outline-none transition-all cursor-pointer"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-rose-500 ml-1 font-black uppercase tracking-wider animate-in fade-in duration-300">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full relative group flex items-center justify-center py-4 px-6 rounded-2xl shadow-xl shadow-indigo-600/20 text-sm font-black text-white bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all active:scale-[0.98] overflow-hidden mt-2"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative flex items-center gap-2">
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin w-5 h-5" />
              Initializing Profile...
            </>
          ) : (
            <>
              Register Profile
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </span>
      </button>

      <div className="pt-4 text-center">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="text-xs font-black text-indigo-500 hover:text-indigo-700 uppercase tracking-widest transition-all hover:tracking-[0.15em] focus:outline-none"
        >
          Already have an account? Sign in
        </button>
      </div>
    </form>
  );
}
