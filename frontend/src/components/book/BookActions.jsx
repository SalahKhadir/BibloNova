import React, { useState, useEffect } from 'react';
import { FiBookOpen, FiDownload, FiHeart, FiBook, FiCheck } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const PREVIEW_PAGE_LIMIT = 4;

// Normalise backend status variants to internal values
const normaliseStatus = (s) => {
  if (!s) return null;
  if (s === 'COMPLETED' || s === 'READ') return 'READ';
  if (s === 'IN_PROGRESS' || s === 'READING') return 'READING';
  return null;
};

const BookActions = ({ bookId, pdfUrl, onReadNow, onPreview, onDownload, initialIsFavorite, initialReadingStatus }) => {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite ?? false);
  const [readingStatus, setReadingStatus] = useState(normaliseStatus(initialReadingStatus));
  const [favLoading, setFavLoading] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    if (!bookId) return;
    // Only fetch separately if the parent didn't supply initial values
    if (initialIsFavorite === undefined) {
      api.get(`/users/favorites/${bookId}/status`)
        .then(res => setIsFavorite(res.data?.isFavorite ?? false))
        .catch(() => {});
    }
    if (initialReadingStatus === undefined) {
      api.get(`/users/reading-history/${bookId}/status`)
        .then(res => setReadingStatus(normaliseStatus(res.data?.status)))
        .catch(() => {});
    }
  }, [bookId]);

  const toggleFavorite = async () => {
    // Optimistic update
    const prev = isFavorite;
    setIsFavorite(!prev);
    setFavLoading(true);
    try {
      if (prev) {
        await api.delete(`/users/favorites/${bookId}`);
        toast.success('Removed from favorites');
      } else {
        await api.post(`/users/favorites/${bookId}`);
        toast.success('Added to favorites');
      }
    } catch {
      setIsFavorite(prev); // revert on error
      toast.error('Failed to update favorites');
    } finally {
      setFavLoading(false);
    }
  };

  const cycleReadingStatus = async () => {
    const next = readingStatus === null ? 'READING' : readingStatus === 'READING' ? 'READ' : null;
    // Optimistic update
    const prev = readingStatus;
    setReadingStatus(next);
    setStatusLoading(true);
    try {
      if (next === null) {
        await api.delete(`/users/reading-history/${bookId}`);
        toast.success('Reading status cleared');
      } else {
        await api.post('/users/reading-history', { bookId, status: next });
        toast.success(next === 'READ' ? 'Marked as finished' : 'Marked as reading');
      }
    } catch {
      setReadingStatus(prev); // revert on error
      toast.error('Failed to update reading status');
    } finally {
      setStatusLoading(false);
    }
  };

  // Read Now button adapts to reading status
  const readNowLabel = readingStatus === 'READ'
    ? 'Read Again'
    : readingStatus === 'READING'
    ? 'Continue Reading'
    : 'Read Now';

  const statusLabel = readingStatus === 'READ'
    ? 'Finished ✓'
    : readingStatus === 'READING'
    ? 'Reading…'
    : 'Mark as Reading';

  const statusStyle = readingStatus === 'READ'
    ? 'bg-emerald-900/30 border-emerald-800/40 text-emerald-400'
    : readingStatus === 'READING'
    ? 'bg-[#660810]/20 border-[#660810]/40 text-[#d6c0b1]'
    : 'bg-transparent border-white/10 text-brand-stone/60 hover:text-brand-stone hover:bg-white/5';

  return (
    <div className="sticky top-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col gap-3">
      <h4 className="text-xs uppercase tracking-widest text-brand-stone/40 mb-1">Actions</h4>

      {pdfUrl && (
        <>
          <button
            onClick={onReadNow}
            className="w-full flex items-center justify-center gap-2 bg-[#660810] hover:bg-[#7a0a13] text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_rgba(102,8,16,0.5)] hover:shadow-[0_0_30px_rgba(102,8,16,0.7)] active:scale-[0.98]"
          >
            {readingStatus === 'READ'
              ? <FiCheck size={16} />
              : <FiBookOpen size={16} />
            }
            {readNowLabel}
          </button>
          <button
            onClick={onPreview}
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-brand-stone py-3.5 rounded-xl font-semibold text-sm transition-all border border-white/10 active:scale-[0.98]"
          >
            Preview (first {PREVIEW_PAGE_LIMIT} pages)
          </button>
          <button
            onClick={onDownload}
            className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-brand-stone py-3.5 rounded-xl font-semibold text-sm transition-all border border-white/10 active:scale-[0.98]"
          >
            <FiDownload size={16} /> Download PDF
          </button>
        </>
      )}

      {/* Favorites */}
      <button
        onClick={toggleFavorite}
        disabled={favLoading}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all border active:scale-[0.98] disabled:opacity-50 ${
          isFavorite
            ? 'bg-[#660810]/20 border-[#660810]/40 text-[#d6c0b1]'
            : 'bg-transparent border-white/10 text-brand-stone/60 hover:text-brand-stone hover:bg-white/5'
        }`}
      >
        <FiHeart size={16} className={isFavorite ? 'fill-current' : ''} />
        {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
      </button>

      {/* Reading Status */}
      <button
        onClick={cycleReadingStatus}
        disabled={statusLoading}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all border active:scale-[0.98] disabled:opacity-50 ${statusStyle}`}
      >
        <FiBook size={16} />
        {statusLabel}
      </button>
    </div>
  );
};

export default BookActions;
