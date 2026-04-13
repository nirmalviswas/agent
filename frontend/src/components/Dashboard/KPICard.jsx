import React from 'react';

export const KPICard = ({ title, value, subtitle, icon, color = "from-indigo-500/20 to-purple-500/5", iconColor = "text-indigo-400" }) => {
  return (
    <div className={`relative overflow-hidden bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl group hover:-translate-y-1`}>
      {/* Background gradient hint */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-50 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`} />
      
      {/* Glossy top reflection */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      
      <div className="relative p-6 z-10 flex items-start justify-between h-full">
        <div className="flex flex-col justify-between h-full">
          <p className="text-gray-300 uppercase tracking-wider text-xs font-semibold mb-3">{title}</p>
          <div>
            <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400 tracking-tight">{value}</p>
            {subtitle && <p className="text-indigo-200/60 text-xs mt-2 font-medium">{subtitle}</p>}
          </div>
        </div>
        
        {icon && (
          <div className="relative flex items-center justify-center p-3 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform duration-300">
            <span className={`text-2xl drop-shadow-lg ${iconColor}`}>{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
};
