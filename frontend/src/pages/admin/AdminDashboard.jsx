import React, { useState, useEffect } from 'react';
import { FiBook, FiUsers, FiActivity, FiStar } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
import GenreDistributionChart from '../../components/admin/GenreDistributionChart';
import UserGrowthChart from '../../components/admin/UserGrowthChart';
import api from '../../utils/api';

const KpiCard = ({ icon: Icon, label, value, loading, accent }) => (
  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex items-center gap-5">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      {loading ? (
        <div className="w-16 h-7 bg-white/10 rounded-lg animate-pulse mb-1" />
      ) : (
        <p className="text-2xl font-extrabold text-white">{value ?? '—'}</p>
      )}
      <p className="text-xs text-brand-stone/50 uppercase tracking-widest">{label}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [genreData, setGenreData] = useState([]);
  const [growthData, setGrowthData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/analytics/summary').catch(() => ({ data: null })),
      api.get('/admin/analytics/genres').catch(() => ({ data: [] })),
      api.get('/admin/analytics/user-growth').catch(() => ({ data: [] })),
    ]).then(([summaryRes, genreRes, growthRes]) => {
      setSummary(summaryRes.data);
      setGenreData(Array.isArray(genreRes.data) ? genreRes.data : []);
      setGrowthData(Array.isArray(growthRes.data) ? growthRes.data : []);
    }).finally(() => setLoading(false));
  }, []);

  const kpis = [
    { icon: FiBook,     label: 'Total Books',   value: summary?.totalBooks,   accent: 'bg-[#660810]/80' },
    { icon: FiUsers,    label: 'Total Users',   value: summary?.totalUsers,   accent: 'bg-violet-900/80' },
    { icon: FiActivity, label: 'Currently Reading', value: summary?.currentlyReading, accent: 'bg-amber-900/80'  },
    { icon: FiStar,     label: 'New Reviews',   value: summary?.newReviews,   accent: 'bg-teal-900/80'   },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />

      <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Dashboard</h1>
          <p className="text-brand-stone/50 mt-1 text-sm">Platform analytics overview</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map(k => (
            <KpiCard key={k.label} {...k} loading={loading} />
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Genre Doughnut — 2 cols */}
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <h2 className="text-sm font-semibold text-white mb-1">Genre Distribution</h2>
            <p className="text-xs text-brand-stone/40 mb-6">Books per category</p>
            <div className="h-64">
              {loading ? (
                <div className="w-full h-full rounded-2xl bg-white/5 animate-pulse" />
              ) : genreData.length === 0 ? (
                <div className="flex items-center justify-center h-full text-brand-stone/30 text-sm">No data yet</div>
              ) : (
                <GenreDistributionChart data={genreData} />
              )}
            </div>
          </div>

          {/* User Growth Line — 3 cols */}
          <div className="lg:col-span-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
            <h2 className="text-sm font-semibold text-white mb-1">User Growth</h2>
            <p className="text-xs text-brand-stone/40 mb-6">New registrations per month</p>
            <div className="h-64">
              {loading ? (
                <div className="w-full h-full rounded-2xl bg-white/5 animate-pulse" />
              ) : growthData.length === 0 ? (
                <div className="flex items-center justify-center h-full text-brand-stone/30 text-sm">No data yet</div>
              ) : (
                <UserGrowthChart data={growthData} />
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
