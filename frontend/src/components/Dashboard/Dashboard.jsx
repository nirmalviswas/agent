import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { kpiAPI } from '../../services/api';
import { KPICard } from './KPICard';
import { AgentModal } from '../Agent/AgentModal';

export const Dashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [agentModalOpen, setAgentModalOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchKPIs = async () => {
      try {
        setLoading(true);
        const response = await kpiAPI.getKPIs();
        setKpis(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load KPIs');
      } finally {
        setLoading(false);
      }
    };

    fetchKPIs();
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dash-wrapper text-white font-sans">
      {/* Background Particles matching login */}
      <div className="dash-bg">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="dash-particle" style={{ '--i': i }} />
        ))}
      </div>

      <div className="dash-content-container relative z-10 px-6 py-6 md:px-12 md:py-10 mx-auto max-w-7xl">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
               <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/30">
                  <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
                    <path d="M8 22 L16 10 L24 22" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M11 18 h10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  </svg>
               </div>
               <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">RBI Loan Analytics</h1>
            </div>
            <p className="text-indigo-200/80 text-sm">Welcome back, <span className="font-semibold text-white">{user?.username}</span></p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button
              id="open-agent-btn"
              onClick={() => setAgentModalOpen(true)}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 border border-white/10"
            >
              <span>🤖</span> Ask Aria
            </button>
            <button
              id="logout-btn"
              onClick={handleLogout}
              className="flex-1 md:flex-none bg-white/10 hover:bg-white/15 text-white font-medium px-6 py-2.5 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main>
          {error && (
            <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-5 py-4 rounded-xl mb-8 flex items-center gap-3 backdrop-blur-md">
              <span className="text-xl">⚠️</span> {error}
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-12 h-12 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin mb-6"></div>
              <p className="text-indigo-200/60 font-medium tracking-wide">Loading RBI Insights...</p>
            </div>
          ) : kpis ? (
            <div className="animate-fade-in-up">
              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                <KPICard
                  title="Total Loans Disbursed"
                  value={`₹${(kpis.total_loan_amount / 1e5).toFixed(2)}L Cr`}
                  subtitle="Across all records"
                  icon="💰"
                  color="from-emerald-500/20 to-teal-500/5"
                  iconColor="text-emerald-400"
                />
                
                <KPICard
                  title="States Covered"
                  value={kpis.states_count}
                  subtitle="Number of Indian states"
                  icon="🗺️"
                  color="from-indigo-500/20 to-blue-500/5"
                  iconColor="text-indigo-400"
                />
                
                <KPICard
                  title="Highest Loan State"
                  value={kpis.state_with_highest_loans}
                  subtitle={`₹${(kpis.highest_loan_amount / 1e5).toFixed(2)}L Cr`}
                  icon="🏆"
                  color="from-amber-500/20 to-orange-500/5"
                  iconColor="text-amber-400"
                />
                
                <KPICard
                  title="Avg Loan per State"
                  value={`₹${(kpis.average_loan_per_state / 1e5).toFixed(2)}L Cr`}
                  subtitle="Average distribution"
                  icon="📊"
                  color="from-purple-500/20 to-pink-500/5"
                  iconColor="text-purple-400"
                />
                
                <KPICard
                  title="Total Records"
                  value={kpis.total_records.toLocaleString()}
                  subtitle="Data points in dataset"
                  icon="📋"
                  color="from-blue-500/20 to-cyan-500/5"
                  iconColor="text-blue-400"
                />
                
                <KPICard
                  title="Time Period"
                  value={`${kpis.years_covered[0]} - ${kpis.years_covered[kpis.years_covered.length - 1]}`}
                  subtitle={`${kpis.years_covered.length} years`}
                  icon="📅"
                  color="from-rose-500/20 to-red-500/5"
                  iconColor="text-rose-400"
                />

                <KPICard
                  title="Top Bank"
                  value={kpis.top_bank}
                  subtitle="Highest Disbursement"
                  icon="🏦"
                  color="from-fuchsia-500/20 to-purple-500/5"
                  iconColor="text-fuchsia-400"
                />
                
                <KPICard
                  title="Top Loan Type"
                  value={kpis.most_common_loan_type}
                  subtitle="Most frequent"
                  icon="📄"
                  color="from-sky-500/20 to-blue-500/5"
                  iconColor="text-sky-400"
                />
                
                <KPICard
                  title="Avg Loan Size"
                  value={`₹${(kpis.average_loan_amount / 1e5).toFixed(2)}L Cr`}
                  subtitle="Per record average"
                  icon="💵"
                  color="from-lime-500/20 to-green-500/5"
                  iconColor="text-lime-400"
                />
              </div>

              {/* Info Section */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <span className="w-1.5 h-6 rounded bg-indigo-500 block"></span>
                  Quick Stats & Context
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                    <h3 className="font-medium text-indigo-300/80 mb-2 uppercase text-xs tracking-wider">Years Analyzed</h3>
                    <p className="text-gray-200 font-medium leading-relaxed">{kpis.years_covered.join(', ')}</p>
                  </div>
                  <div className="bg-black/20 rounded-xl p-5 border border-white/5">
                    <h3 className="font-medium text-indigo-300/80 mb-2 uppercase text-xs tracking-wider">Overall Scope</h3>
                    <p className="text-gray-200 font-medium">
                      Analysis spans <span className="text-white font-bold">{kpis.total_records}</span> loan records across <span className="text-white font-bold">{kpis.states_count}</span> distinct states.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>

      {/* Agent Modal */}
      <AgentModal
        isOpen={agentModalOpen}
        onClose={() => setAgentModalOpen(false)}
      />

      <style>{`
        /* ── Theme matches Auth wrapper ── */
        .dash-wrapper {
          min-height: 100vh;
          background: radial-gradient(ellipse at 20% 60%, hsl(248,60%,14%) 0%, hsl(225,40%,8%) 60%, hsl(210,30%,5%) 100%);
          position: relative;
          overflow-x: hidden;
        }

        .dash-bg { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .dash-particle {
          position: absolute;
          width: calc(3px + var(--i) * 2px);
          height: calc(3px + var(--i) * 2px);
          border-radius: 50%;
          background: hsla(248, 70%, 65%, calc(0.04 + var(--i) * 0.015));
          top: calc(var(--i) * 6.5% + 2%);
          left: calc(var(--i) * 6.3% + 1%);
          animation: float calc(8s + var(--i) * 1.5s) ease-in-out infinite alternate;
        }
        
        @keyframes float {
          from { transform: translateY(0) scale(1); }
          to   { transform: translateY(-30px) scale(1.1); }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};
