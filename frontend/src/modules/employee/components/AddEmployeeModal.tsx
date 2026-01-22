import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Swal from "sweetalert2";
import { employeeApi } from "../api/employee.api";
import { X, User, Mail, Phone, Lock, ShieldCheck, Loader2 } from "lucide-react";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: "ADMIN" | "USER";
}

const schema = yup.object({
  name: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Enter valid 10 digit phone number")
    .required("Phone number is required"),
  password: yup
    .string()
    .min(6, "Minimum 6 characters")
    .required("Password is required"),
  role: yup.mixed<"ADMIN" | "USER">().oneOf(["ADMIN", "USER"]).required(),
});

export default function AddEmployeeModal({ onClose, onSuccess }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      role: "USER",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await employeeApi.add({
        fullName: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        accountType: data.role,
      });

      await Swal.fire({
        icon: "success",
        title: "Employee Added",
        text: "Employee account created successfully",
        timer: 1500,
        showConfirmButton: false,
        customClass: {
          popup: 'rounded-2xl',
        }
      });

      reset();
      onSuccess();
    } catch (error: any) {
      Swal.fire({
        icon: "error",
        title: "Failed",
        text:
          error?.response?.data?.message ||
          "Unable to create employee",
        customClass: {
          popup: 'rounded-2xl',
        }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-md border border-white/20 animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
               <User className="w-5 h-5 text-white/90" />
               Add New Employee
            </h2>
            <p className="text-indigo-100 text-sm mt-1">Create a new employee account</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-2 transition-all focus:outline-none"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit, () => {
             // Form invalid feedback if needed
          })}
          className="p-6 space-y-5"
        >
          {/* NAME */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              Full Name
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors">
                <User className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500" />
              </div>
              <input
                {...register("name")}
                className={`block w-full pl-10 pr-4 py-2.5 border rounded-xl text-gray-900 placeholder-gray-400 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
                  errors.name ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"
                }`}
                placeholder="John Doe"
              />
            </div>
            {errors.name && (
              <p className="text-sm text-red-500 mt-1 ml-1 font-medium flex items-center animate-in slide-in-from-left-2 fade-in">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors">
                <Mail className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500" />
              </div>
              <input
                {...register("email")}
                type="email"
                className={`block w-full pl-10 pr-4 py-2.5 border rounded-xl text-gray-900 placeholder-gray-400 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
                  errors.email ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"
                }`}
                placeholder="you@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-sm text-red-500 mt-1 ml-1 font-medium flex items-center animate-in slide-in-from-left-2 fade-in">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              Phone Number
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors">
                <Phone className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500" />
              </div>
              <input
                {...register("phone")}
                type="text"
                maxLength={10}
                className={`block w-full pl-10 pr-4 py-2.5 border rounded-xl text-gray-900 placeholder-gray-400 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
                  errors.phone ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"
                }`}
                placeholder="9876543210"
              />
            </div>
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1 ml-1 font-medium flex items-center animate-in slide-in-from-left-2 fade-in">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors">
                <Lock className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500" />
              </div>
              <input
                {...register("password")}
                type="password"
                className={`block w-full pl-10 pr-4 py-2.5 border rounded-xl text-gray-900 placeholder-gray-400 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all ${
                  errors.password ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"
                }`}
                placeholder="••••••••"
              />
            </div>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1 ml-1 font-medium flex items-center animate-in slide-in-from-left-2 fade-in">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* ROLE */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">
              Account Role
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none transition-colors">
                <ShieldCheck className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500" />
              </div>
              <select
                {...register("role")}
                className={`block w-full pl-10 pr-10 py-2.5 border rounded-xl text-gray-900 placeholder-gray-400 bg-white/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none transition-all cursor-pointer ${
                  errors.role ? "border-red-300 focus:border-red-500 focus:ring-red-500/20" : "border-gray-200"
                }`}
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 focus:outline-none transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-bold hover:from-indigo-700 hover:to-violet-700 hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-indigo-500/30 transition-all flex items-center disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" />
                  Adding...
                </>
              ) : (
                "Add Employee"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
