import React, { useState } from 'react';
import { Shield, Bell, RefreshCw, Terminal } from 'lucide-react';
import StatCard from './components/StatCard';
import { networkStats, recentAlerts } from './data/mockData';

export default function App() {
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulasi loading state untuk tombol refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500/30 pb-10">
      {/* Top Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/50 sticky top-0 z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-500" />
            <span className="font-bold text-xl tracking-wide text-slate-100">SecOps<span className="text-blue-500">Dash</span></span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-100 transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </button>
            <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm text-white">
              ZD
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">System Overview</h1>
            <p className="text-slate-400 mt-1">Real-time network traffic and threat analysis.</p>
          </div>
          <button 
            onClick={handleRefresh}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition-all text-sm font-medium w-full sm:w-auto"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>

        {/* Stats Grid - Mapping data array ke komponen StatCard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {networkStats.map((stat) => (
            <StatCard 
              key={stat.id}
              title={stat.label} 
              value={stat.value} 
              type={stat.status} 
            />
          ))}
        </div>

        {/* Alerts Table Section */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          <div className="p-6 border-b border-slate-800 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-slate-400" />
            <h2 className="text-lg font-semibold text-slate-100">Recent Security Alerts</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-950/50 text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-medium">Time</th>
                  <th className="px-6 py-4 font-medium">Threat Type</th>
                  <th className="px-6 py-4 font-medium">Source / IP</th>
                  <th className="px-6 py-4 font-medium">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {recentAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 text-slate-400">{alert.time}</td>
                    <td className="px-6 py-4 font-medium text-slate-200">{alert.type}</td>
                    <td className="px-6 py-4 font-mono text-slate-400">{alert.source}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${
                        alert.severity === 'High' 
                          ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                          : alert.severity === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                      }`}>
                        {alert.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}