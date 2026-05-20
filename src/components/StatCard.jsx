import React from 'react';
import { Activity, ShieldAlert, CheckCircle } from 'lucide-react';

export default function StatCard({ title, value, type }) {
  // Fungsi untuk menentukan warna dan icon berdasarkan status
  const getIconAndColor = () => {
    switch (type) {
      case 'warning':
        return { icon: <ShieldAlert className="w-6 h-6 text-red-500" />, color: 'border-red-500/50 bg-red-500/10' };
      case 'normal':
        return { icon: <Activity className="w-6 h-6 text-blue-500" />, color: 'border-blue-500/50 bg-blue-500/10' };
      case 'good':
      default:
        return { icon: <CheckCircle className="w-6 h-6 text-emerald-500" />, color: 'border-emerald-500/50 bg-emerald-500/10' };
    }
  };

  const style = getIconAndColor();

  return (
    <div className={`p-6 rounded-xl border ${style.color} backdrop-blur-sm flex items-center justify-between transition-transform hover:scale-105`}>
      <div>
        <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
      </div>
      <div className="p-3 bg-slate-900/50 rounded-lg">
        {style.icon}
      </div>
    </div>
  );
}