import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { getFileUrl } from '../../utils/api';

const Skeleton = () => (
  <div className="flex-shrink-0 w-48 flex flex-col gap-3 animate-pulse">
    <div className="w-48 h-64 rounded-2xl bg-white/10" />
    <div className="h-3 bg-white/10 rounded w-3/4" />
    <div className="h-2.5 bg-white/10 rounded w-1/2" />
    <div className="h-6 bg-white/5 rounded-full w-24" />
  </div>
);

const RecommendationCard = ({ rec }) => {
  const [showReason, setShowReason] = useState(false);
  const authors = Array.isArray(rec.book?.authors)
    ? rec.book.authors.map(a => a.name ?? a.fullName ?? a).join(', ')
    : rec.book?.authors || '';

  return (
    <div className="flex-shrink-0 w-48 flex flex-col gap-2 group">
      {/* Cover */}
      <Link to={`/collection/${rec.book?.id}`} className="block relative">
        <div className="w-48 h-64 rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] group-hover:shadow-[0_12px_40px_rgba(102,8,16,0.3)] transition-all">
          {rec.book?.coverImageUrl ? (
            <img
              src={getFileUrl(rec.book.coverImageUrl)}
              alt={rec.book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/192x256?text=?'; }}
            />
          ) : (
            <div className="w-full h-full bg-black/40 flex items-center justify-center text-brand-stone/20 text-sm">No cover</div>
          )}
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
        </div>
      </Link>

      {/* Title + author */}
      <Link to={`/collection/${rec.book?.id}`} className="block">
        <p className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-brand-stone transition-colors">
          {rec.book?.title}
        </p>
        {authors && (
          <p className="text-brand-stone/40 text-xs mt-0.5 truncate">{authors}</p>
        )}
      </Link>

      {/* Why this? badge + tooltip */}
      {rec.reason && (
        <div className="relative">
          <button
            onClick={() => setShowReason(p => !p)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#660810]/20 border border-[#660810]/30 text-[#d6c0b1] text-[10px] font-medium hover:bg-[#660810]/30 transition-colors"
          >
            <span>✨</span> Why this?
          </button>
          {showReason && (
            <div className="absolute bottom-full left-0 mb-2 w-52 bg-[#1a0505]/95 backdrop-blur-xl border border-[#660810]/30 rounded-xl p-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)] z-20">
              <p className="text-[#d6c0b1] text-xs leading-relaxed">{rec.reason}</p>
              <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-[#1a0505] border-r border-b border-[#660810]/30 rotate-45" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const RecommendationsSection = () => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/ai/recommendations')
      .then(res => {
        const data = res.data;
        setRecs(Array.isArray(data) ? data : data?.recommendations ?? []);
      })
      .catch(() => setRecs([]))
      .finally(() => setLoading(false));
  }, []);

  // Hide section entirely if not loading and no results
  if (!loading && recs.length === 0) return null;

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-lg font-bold text-white tracking-tight">
          ✨ BibloBot's Top Picks for You
        </h2>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#660810]/20 text-[#d6c0b1] border border-[#660810]/30 font-medium">
          AI
        </span>
        {loading && (
          <span className="text-xs text-brand-stone/30 italic">Gemini is thinking…</span>
        )}
      </div>

      {/* Horizontal scroll row */}
      <div className="flex gap-5 overflow-x-auto pb-3 scrollbar-hide -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        {loading
          ? [1, 2, 3].map(i => <Skeleton key={i} />)
          : recs.map((rec, i) => <RecommendationCard key={rec.book?.id ?? i} rec={rec} />)
        }
      </div>
    </div>
  );
};

export default RecommendationsSection;
