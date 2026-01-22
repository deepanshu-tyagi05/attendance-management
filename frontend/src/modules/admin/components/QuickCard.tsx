import { Link } from "react-router-dom";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface Props {
  title: string;
  description: string;
  link: string;
  icon?: LucideIcon;
}

export default function QuickCard({ title, description, link, icon: Icon }: Props) {
  return (
    <Link
      to={link}
      className="group relative bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 flex items-center justify-between overflow-hidden"
    >
      <div className="z-10 flex items-center gap-4">
        {Icon && (
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <div>
          <h3 className="text-lg font-black text-gray-900 tracking-tight leading-none mb-1">
            {title}
          </h3>
          <p className="text-sm font-medium text-gray-500 leading-tight">
            {description}
          </p>
        </div>
      </div>

      <div className="z-10 flex items-center justify-center p-2 rounded-full bg-gray-50 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-all duration-300 transform group-hover:translate-x-1">
        <ArrowRight className="w-5 h-5" />
      </div>
      
      {/* Decorative background element */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-indigo-50/50 rounded-full blur-2xl group-hover:bg-indigo-100/50 transition-all duration-500" />
    </Link>
  );
}
