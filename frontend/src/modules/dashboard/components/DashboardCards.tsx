import { 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  PartyPopper,
  BarChart3,
  TrendingUp,
  Users2,
  AlertCircle
} from "lucide-react";

export default function DashboardCards() {
  // Calculate percentages for charts 
  const totalDays = 32;
  const presentPercentage = Math.round((22 / totalDays) * 100);
  const absentPercentage = Math.round((10 / totalDays) * 100);
  const leavePercentage = Math.round((11 / 22) * 100);
  
  // Performance level based on attendance 
  const getPerformanceLevel = () => {
    if (presentPercentage >= 90) return { level: 'Exceptional', color: 'text-emerald-600', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' };
    if (presentPercentage >= 75) return { level: 'Stable', color: 'text-blue-600', bg: 'bg-blue-500/10', border: 'border-blue-500/20' };
    if (presentPercentage >= 60) return { level: 'Moderate', color: 'text-amber-600', bg: 'bg-amber-500/10', border: 'border-amber-500/20' };
    return { level: 'Action Required', color: 'text-rose-600', bg: 'bg-rose-500/10', border: 'border-rose-500/20' };
  };
  
  const performance = getPerformanceLevel(); 

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Today's Status - Premium Ultra Card */}
        <div className="group relative bg-linear-to-br from-indigo-600 to-violet-700 rounded-4xl p-7 text-white overflow-hidden shadow-2xl shadow-indigo-200 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 opacity-20 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-12">
            <div className="w-40 h-40 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md border border-white/30 ring-4 ring-white/10">
                <CheckCircle2 className="h-7 w-7 text-white" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20">
                Live Status
              </span>
            </div>
            <h3 className="text-indigo-100/80 text-[11px] font-black uppercase tracking-widest mb-1">Current Attendance</h3>
            <p className="text-4xl font-black mb-4 tracking-tight">Present</p>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-black/10 rounded-xl w-fit backdrop-blur-sm border border-white/5">
              <Clock className="h-4 w-4 text-indigo-200" />
              <span className="text-xs font-bold text-indigo-50">Log: 09:15 AM</span>
            </div>
          </div>
        </div>
          
        {/* Total Present - High Fidelity Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-4xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-7 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] group">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-emerald-50 rounded-2xl group-hover:bg-emerald-100 transition-colors">
              <Users2 className="h-7 w-7 text-emerald-600" />
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-emerald-600 block leading-none">{presentPercentage}%</span>
              <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-tighter">Yield</span>
            </div>
          </div>
          <h3 className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-1">Total Integrity</h3>
          <p className="text-3xl font-black text-gray-900 mb-6 tracking-tight">22 Days</p>
          
          {/* Enhanced Mini Chart */}
          <div className="flex items-end justify-between h-12 gap-1 mb-3">
            {[65, 45, 80, 60, 85, 95, 78, 92, 87, 71, 89, 93].map((height, i) => (
              <div key={i} className="flex-1">
                <div 
                  className="bg-emerald-500/20 rounded-full transition-all duration-500 group-hover:bg-emerald-500/40 relative overflow-hidden" 
                  style={{ height: `100%` }}
                >
                  <div 
                    className="absolute bottom-0 left-0 w-full bg-emerald-500 rounded-full transition-all duration-700 delay-150 group-hover:scale-y-110"
                    style={{ height: `${height}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 pt-2 border-t border-gray-50">
            <TrendingUp className="h-4 w-4 text-emerald-500" />
            <span className="text-[11px] font-black text-emerald-600 uppercase tracking-wider">+5.2% Growth</span>
          </div>
        </div>

        {/* Total Absent - Premium Ring Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-4xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-7 transition-all duration-500 group">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-rose-50 rounded-2xl group-hover:bg-rose-100 transition-colors">
              <XCircle className="h-7 w-7 text-rose-600" />
            </div>
            <div className="relative h-14 w-14 flex items-center justify-center">
              <svg className="w-14 h-14 transform -rotate-90">
                <circle cx="28" cy="28" r="24" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                <circle 
                  cx="28" 
                  cy="28" 
                  r="24" 
                  stroke="currentColor" 
                  strokeWidth="6" 
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 24}`}
                  strokeDashoffset={`${2 * Math.PI * 24 * (1 - absentPercentage / 100)}`}
                  className="text-rose-500 transition-all duration-1000 ease-out group-hover:stroke-rose-600"
                />
              </svg>
              <span className="absolute text-[11px] font-black text-rose-600">{absentPercentage}%</span>
            </div>
          </div>
          <h3 className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-1">Absence Index</h3>
          <p className="text-3xl font-black text-gray-900 mb-2 tracking-tight">10 Days</p>
          <p className="text-[11px] font-bold text-gray-400 max-w-[140px] leading-relaxed">System recorded inactivity over the period.</p>
        </div>

        {/* Remaining Leaves - Premium Progress Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-4xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-7 transition-all duration-500 group overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div className="p-3 bg-indigo-50 rounded-2xl group-hover:bg-indigo-100 transition-colors">
              <Calendar className="h-7 w-7 text-indigo-600" />
            </div>
            <span className={`text-[10px] font-black ${performance.color} ${performance.bg} ${performance.border} px-4 py-1.5 rounded-full border tracking-wide uppercase`}>
              {performance.level}
            </span>
          </div>
          <h3 className="text-gray-400 text-[11px] font-black uppercase tracking-widest mb-1">Available Quota</h3>
          <p className="text-3xl font-black text-gray-900 mb-6 tracking-tight">11 Days</p>
          
          <div className="space-y-3">
            <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
              <span>Balance Utilized</span>
              <span className="text-indigo-600">{leavePercentage}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-linear-to-r from-indigo-500 to-violet-600 h-full rounded-full transition-all duration-1000 relative"
                style={{ width: `${leavePercentage}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-[pulse_2s_infinite]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Next Holiday - Ultra Glass Card */}
        <div className="group relative bg-linear-to-br from-indigo-900 to-indigo-950 rounded-[2.5rem] p-10 text-white shadow-2xl overflow-hidden min-h-[280px] flex items-center">
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-400/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-violet-500/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4" />
          
          <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 mb-6">
                <PartyPopper className="h-5 w-5 text-indigo-200" />
                <span className="text-sm font-black text-indigo-100 uppercase tracking-[0.2em]">Upcoming Event</span>
              </div>
              <h3 className="text-5xl font-black mb-3 tracking-tighter leading-tight italic">Happy <br />New Year</h3>
              <p className="text-indigo-200/60 font-medium tracking-wide">Prepare for the celebration ahead.</p>
            </div>
            
            <div className="bg-white/0.03 backdrop-blur-2xl rounded-4xl p-8 border border-white/10 shadow-2xl min-w-[220px] text-center transform transition-transform duration-500 group-hover:scale-105">
              <p className="text-5xl font-black mb-1 bg-linear-to-b from-white to-indigo-300 bg-clip-text text-transparent">JAN 1</p>
              <p className="text-indigo-200/40 text-xs font-black uppercase tracking-[0.3em] mb-4">Thursday • 2026</p>
              <div className="h-px w-10 bg-indigo-500/30 mx-auto mb-4" />
              <div className="flex items-center justify-center gap-2 px-3 py-1.5 bg-indigo-500/20 rounded-xl">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                 <span className="text-[10px] font-black text-indigo-100 uppercase tracking-widest">In 2 Days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Analytics - Premium Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.04)] p-10 transition-all duration-500 group">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-2xl font-black text-gray-900 tracking-tight leading-none mb-2">Workspace Insight</h3>
              <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Monthly Trend Analysis</p>
            </div>
            <div className="p-4 bg-linear-to-br from-indigo-500 to-violet-600 rounded-3xl shadow-xl shadow-indigo-200">
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
          </div>
          
          <div className="space-y-6">
            {[
              { label: 'Integrity (Present)', value: 22, color: 'bg-emerald-500', bg: 'bg-emerald-50', percentage: 69, icon: CheckCircle2 },
              { label: 'Attrition (Absent)', value: 10, color: 'bg-rose-500', bg: 'bg-rose-50', percentage: 31, icon: XCircle },
              { label: 'Utilization (Leave)', value: 11, color: 'bg-indigo-500', bg: 'bg-indigo-50', percentage: 50, icon: Calendar }
            ].map((item, index) => (
              <div key={index} className="space-y-2 group/item">
                <div className="flex justify-between items-end">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 ${item.bg} rounded-lg group-hover/item:scale-110 transition-transform`}>
                      <item.icon className={`h-4 w-4 ${item.color.replace('bg-', 'text-')}`} />
                    </div>
                    <span className="text-sm font-black text-gray-600 uppercase tracking-wider">{item.label}</span>
                  </div>
                  <span className="text-lg font-black text-gray-900 tracking-tight">{item.value} <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest ml-1">Days</span></span>
                </div>
                <div className="w-full bg-gray-50 rounded-full h-4 overflow-hidden border border-gray-100 p-0.5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 delay-300 ${item.color} relative shadow-sm`}
                    style={{ width: `${item.percentage}%` }}
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-full animate-[shimmer_2s_infinite]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 flex items-center justify-between p-6 bg-linear-to-r from-gray-50 to-transparent rounded-3xl border border-gray-100 group-hover:from-indigo-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 flex items-center justify-center rounded-2xl ${performance.bg} ${performance.border} border ring-4 ring-white`}>
                <AlertCircle className={`h-6 w-6 ${performance.color}`} />
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Current Evaluation</p>
                <p className={`text-xl font-black ${performance.color} tracking-tight leading-none`}>{performance.level}</p>
              </div>
            </div>
            <TrendingUp className={`h-6 w-6 ${performance.color} opacity-40 group-hover:scale-110 transition-transform`} />
          </div>
        </div>
      </div>
    </div>
  );
}
