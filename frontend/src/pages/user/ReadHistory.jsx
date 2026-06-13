import React, { useState, useEffect } from 'react';
import { LuBookOpen as BookOpen } from 'react-icons/lu';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BookCard from '../../components/book/BookCard';
import api from '../../utils/api';

const TABS = [
  { key: 'ALL', label: 'All' },
  { key: 'READING', label: 'In Progress' },
  { key: 'READ', label: 'Finished' },
];

const StatusBadge = ({ status }) => {
  const normalised = (status === 'IN_PROGRESS' || status === 'READING') ? 'READING'
    : (status === 'COMPLETED' || status === 'READ') ? 'READ'
      : null;

  if (!normalised) return null;

  return normalised === 'READ' ? (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-emerald-900/40 text-emerald-400 border border-emerald-800/60 backdrop-blur-md shadow-[0_0_10px_rgba(52,211,153,0.2)]">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Finished
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-[#800020]/60 text-[#ff4d4d] border border-[#800020]/80 backdrop-blur-md shadow-[0_0_10px_rgba(255,77,77,0.3)]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d4d] animate-pulse" /> Reading
    </span>
  );
};

const ReadHistory = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL');

  useEffect(() => {
    api.get('/users/reading-history')
      .then(res => {
        const data = res.data;
        setEntries(Array.isArray(data) ? data : data?.content ?? []);
      })
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  }, []);

  const normaliseStatus = (s) => {
    if (s === 'COMPLETED' || s === 'READ') return 'READ';
    if (s === 'IN_PROGRESS' || s === 'READING') return 'READING';
    return null;
  };

  const filtered = activeTab === 'ALL'
    ? entries
    : entries.filter(e => normaliseStatus(e.status) === activeTab);

  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24 mx-auto max-w-7xl px-6 w-full pb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#800020]/20 flex items-center justify-center border border-[#800020]/30 shadow-[0_0_15px_rgba(128,0,32,0.2)]">
            <BookOpen className="w-6 h-6 text-[#ff4d4d]" />
          </div>
          <div>
            <h1 className="font-display text-4xl font-extrabold text-white tracking-tight">Read History</h1>
            <p className="text-gray-400 text-sm mt-1">Track your reading journey</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/5 pb-6">
          {TABS.map(tab => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={[
                  "px-4 py-2 rounded-full text-xs uppercase tracking-[0.1em] border transition font-medium",
                  active
                    ? "border-[#800020]/60 bg-[#800020]/15 text-[#ff4d4d] shadow-[0_0_20px_-8px_rgba(255,77,77,0.6)]"
                    : "border-white/10 bg-[#111111] text-gray-400 hover:text-white hover:border-[#800020]/40"
                ].join(" ")}
              >
                {tab.label}
                {tab.key !== 'ALL' && !loading && (
                  <span className="ml-2 px-1.5 py-0.5 rounded-md bg-white/10 text-[10px]">
                    {entries.filter(e => normaliseStatus(e.status) === tab.key).length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-[#800020] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 bg-[#111111] border border-white/10 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <BookOpen className="w-12 h-12 text-gray-600" />
            <p className="font-display text-2xl font-bold text-white">
              {activeTab === 'ALL' ? 'No reading history yet' : `No ${activeTab === 'READING' ? 'in-progress' : 'finished'} books`}
            </p>
            <p className="text-gray-400 text-sm">Start reading a book to track your progress here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filtered.map(entry => (
              <BookCard
                key={entry.book?.id || entry.bookId}
                book={entry.book || entry}
                badge={<StatusBadge status={entry.status} />}
              />
            ))}
          </div>
        )}
      </main>

    </div>
  );
};

export default ReadHistory;
