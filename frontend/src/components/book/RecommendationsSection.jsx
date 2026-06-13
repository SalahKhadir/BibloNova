import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { LuSparkles as Sparkles, LuChevronLeft as ChevronLeft, LuChevronRight as ChevronRight } from 'react-icons/lu';
import api, { getFileUrl } from '../../utils/api';

const Skeleton = () => (
  <div className="relative shrink-0 snap-start w-[260px] sm:w-[280px] animate-pulse">
    <div className="relative rounded-xl border border-white/10 bg-[#111111] overflow-hidden h-[380px]">
      <div className="absolute inset-0 bg-white/5" />
    </div>
  </div>
);

const RecommendationCard = ({ rec }) => {
  const [showReason, setShowReason] = useState(false);
  const authors = Array.isArray(rec.book?.authors)
    ? rec.book.authors.map(a => a.name ?? a.fullName ?? a).join(', ')
    : rec.book?.authors || '';

  const category = Array.isArray(rec.book?.categories) && rec.book.categories.length > 0
    ? (typeof rec.book.categories[0] === 'object' ? rec.book.categories[0].name : rec.book.categories[0])
    : rec.book?.genre || 'Recommended';

  return (
    <div className="relative shrink-0 snap-start w-[260px] sm:w-[280px]">
      <Link to={`/collection/${rec.book?.id}`} className="block relative rounded-xl border border-[#800020]/25 bg-[#111111] overflow-hidden shadow-[0_0_30px_-12px_rgba(255,77,77,0.5)] group">
        <div className="aspect-[3/4] relative bg-[#1a0a0a]">
          {rec.book?.coverImageUrl ? (
            <img
              src={getFileUrl(rec.book.coverImageUrl)}
              alt={rec.book?.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/300x400/111/444?text=?'; }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/40 to-[#1a0a0a]" />
          )}
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/70 mb-1 font-semibold">
              {category}
            </p>
            <p className="font-display text-2xl leading-tight text-white font-bold line-clamp-2">{rec.book?.title}</p>
            <p className="text-xs text-white/70 mt-1 truncate">{authors}</p>
          </div>
        </div>
      </Link>
      <div className="px-4 py-3 border border-t-0 border-[#800020]/25 rounded-b-xl bg-[#1a0a0a] flex items-start gap-2 relative z-10">
        <Sparkles className="h-3.5 w-3.5 text-[#ff4d4d] mt-0.5 shrink-0" />
        <p className="text-xs text-gray-300 italic leading-snug line-clamp-3">{rec.reason || "Handpicked by BibloBot based on your taste."}</p>
      </div>
    </div>
  );
};

const RecommendationsSection = () => {
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef(null);

  useEffect(() => {
    api.get('/ai/recommendations')
      .then(res => {
        const data = res.data;
        setRecs(Array.isArray(data) ? data : data?.recommendations ?? []);
      })
      .catch(() => setRecs([]))
      .finally(() => setLoading(false));
  }, []);

  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (!loading && recs.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#800020]/20 via-[#1a0a0a] to-[#1a0a0a] -mt-16 pt-24 mb-12">
      <div className="mx-auto max-w-7xl px-6 pb-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#800020]/30 bg-[#800020]/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#ff4d4d] mb-3">
              <Sparkles className="h-3 w-3" /> BibloBot's Top Picks
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-[#ff4d4d] leading-tight font-bold">
              Curated for you, tonight.
            </h1>
            <p className="mt-2 max-w-xl text-sm text-gray-400">
              AI personalized recommendations drawn from your reading history and library catalog.
            </p>
          </div>
          <div className="hidden sm:flex gap-2">
            <button
              onClick={() => scrollCarousel(-1)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/10 bg-[#1a0a0a]/60 hover:border-[#800020]/60 hover:text-[#ff4d4d] transition"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollCarousel(1)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/10 bg-[#1a0a0a]/60 hover:border-[#800020]/60 hover:text-[#ff4d4d] transition"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-6 -mx-6 px-6 snap-x snap-mandatory scrollbar-hide"
        >
          {loading
            ? [1, 2, 3, 4].map(i => <Skeleton key={i} />)
            : recs.map((rec, i) => <RecommendationCard key={rec.book?.id ?? i} rec={rec} />)
          }
        </div>
      </div>
    </section>
  );
};

export default RecommendationsSection;
