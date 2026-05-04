import React, { useState, useEffect } from 'react';
import { FiBook } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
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
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-900/60 text-emerald-400 border border-emerald-800/40 backdrop-blur-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Finished
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#660810]/60 text-[#d6c0b1] border border-[#660810]/40 backdrop-blur-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-[#d6c0b1] animate-pulse" /> Reading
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
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#660810]/20 flex items-center justify-center">
            <FiBook className="w-5 h-5 text-[#d6c0b1]" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Read History</h1>
            <p className="text-brand-stone/50 text-sm mt-0.5">Track your reading journey</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8">
          {TABS.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? 'bg-[#660810] text-white shadow-[0_0_15px_rgba(102,8,16,0.4)]'
                  : 'bg-white/5 text-brand-stone/60 hover:bg-white/10 hover:text-brand-stone border border-white/10'
              }`}
            >
              {tab.label}
              {tab.key !== 'ALL' && !loading && (
                <span className="ml-2 text-xs opacity-60">
                  {entries.filter(e => normaliseStatus(e.status) === tab.key).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white/5 border border-white/10 rounded-3xl">
            <FiBook className="w-12 h-12 text-brand-stone/20" />
            <p className="text-xl font-semibold text-white">
              {activeTab === 'ALL' ? 'No reading history yet!' : `No ${activeTab === 'READING' ? 'in-progress' : 'finished'} books.`}
            </p>
            <p className="text-brand-stone/50 text-sm">Start reading a book to track your progress here.</p>
          </div>
        ) : (
          <div className="card-grid">
            {filtered.map(entry => (
              <BookCard
                key={entry.book?.id || entry.bookId}
                book={entry.book || entry}
                badge={<StatusBadge status={entry.status} />}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadHistory;
