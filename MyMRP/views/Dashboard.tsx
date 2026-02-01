
import React from 'react';
import { ShoppingBag, Box, AlertTriangle, CheckCircle, TrendingUp, Users, AlertCircle, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Notification } from '../types';

const data = [
  { name: 'Mon', demand: 4000, supply: 2400 },
  { name: 'Tue', demand: 3000, supply: 1398 },
  { name: 'Wed', demand: 2000, supply: 9800 },
  { name: 'Thu', demand: 2780, supply: 3908 },
  { name: 'Fri', demand: 1890, supply: 4800 },
  { name: 'Sat', demand: 2390, supply: 3800 },
  { name: 'Sun', demand: 3490, supply: 4300 },
];

interface DashboardViewProps {
  notifications: Notification[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ notifications }) => {
  const activeAlerts = notifications.filter(n => !n.isRead && (n.severity === 'Critical' || n.severity === 'Warning'));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Operations Dashboard</h1>
          <p className="text-slate-500">Real-time supply chain and production overview.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Export Report</button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">Run MRP Live</button>
        </div>
      </div>

      {/* Dynamic Alerts Banner */}
      {activeAlerts.length > 0 && (
        <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center justify-between shadow-sm shadow-red-100 animate-in slide-in-from-top-4">
          <div className="flex items-center gap-4">
            <div className="bg-red-600 p-2 rounded-xl text-white">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-red-900">{activeAlerts.length} Critical Alerts Require Attention</p>
              <p className="text-xs text-red-700">Immediate stockout or delivery delay risks detected in supply chain.</p>
            </div>
          </div>
          <button className="text-red-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:underline">
            View Alerts <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Demand', value: '12,450', sub: '+12% from last month', icon: <ShoppingBag className="text-blue-600" />, bg: 'bg-blue-50' },
          { label: 'Shortage Items', value: '42', sub: 'Requires attention', icon: <AlertTriangle className="text-amber-600" />, bg: 'bg-amber-50' },
          { label: 'Pending POs', value: '156', sub: '8 arriving today', icon: <Box className="text-indigo-600" />, bg: 'bg-indigo-50' },
          { label: 'Plant Efficiency', value: '94.2%', sub: 'Target: 95%', icon: <CheckCircle className="text-emerald-600" />, bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between hover:border-indigo-200 transition-colors">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-xs text-slate-400 mt-1">{stat.sub}</p>
            </div>
            <div className={`p-3 rounded-xl ${stat.bg}`}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Demand vs Supply Forecast</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-xs outline-none focus:ring-2 focus:ring-indigo-500/20">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip />
                <Area type="monotone" dataKey="demand" stroke="#4f46e5" fillOpacity={1} fill="url(#colorDemand)" strokeWidth={2} />
                <Area type="monotone" dataKey="supply" stroke="#10b981" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts / News Feed */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-bold text-slate-900">Priority Alerts</h3>
             <span className="text-xs text-indigo-600 font-bold cursor-pointer hover:underline">View All</span>
          </div>
          <div className="space-y-4">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3 mb-1">
                  <div className={`p-1.5 rounded-lg ${
                    n.severity === 'Critical' ? 'bg-red-100 text-red-600' : 
                    n.severity === 'Warning' ? 'bg-amber-100 text-amber-600' : 
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {n.severity === 'Critical' ? <AlertCircle size={14} /> : <AlertTriangle size={14} />}
                  </div>
                  <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{n.title}</p>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal line-clamp-2">{n.message}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
             <p className="text-xs font-bold text-indigo-900 mb-1">AI Logistics Note</p>
             <p className="text-[10px] text-indigo-700 leading-relaxed">
               Weather disruptions in the Pacific Northwest may delay Supplier Site S2 shipments by 48-72 hours.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
