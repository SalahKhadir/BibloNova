import React, { useState, useEffect, useCallback } from 'react';
import { FiStar, FiRefreshCw } from 'react-icons/fi';
import api, { getFileUrl } from '../../utils/api';

const Stars = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map(s => (
      <FiStar
        key={s}
        size={13}
        className={s <= rating ? 'fill-amber-400 text-amber-400' : 'text-brand-stone/20'}
      />
    ))}
  </div>
);

const ReviewList = ({ bookId, refreshTrigger }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = useCallback(() => {
    setLoading(true);
    api.get(`/reviews/book/${bookId}`)
      .then(res => {
        const data = res.data;
        setReviews(Array.isArray(data) ? data : data?.content ?? []);
      })
      .catch(() => setReviews([]))
      .finally(() => setLoading(false));
  }, [bookId]);

  useEffect(() => { fetchReviews(); }, [fetchReviews, refreshTrigger]);

  const avgRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-xs uppercase tracking-widest text-brand-stone/40">Reviews</h3>
          {avgRating && (
            <div className="flex items-center gap-1.5">
              <FiStar size={13} className="fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-white">{avgRating}</span>
              <span className="text-xs text-brand-stone/40">({reviews.length})</span>
            </div>
          )}
        </div>
        <button onClick={fetchReviews} className="p-1.5 text-brand-stone/30 hover:text-brand-stone transition-colors">
          <FiRefreshCw size={13} />
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-8">
          <div className="w-6 h-6 border-2 border-[#660810] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : reviews.length === 0 ? (
        <p className="text-brand-stone/30 text-sm italic py-4">No reviews yet. Be the first to share your thoughts!</p>
      ) : (
        reviews.map(review => {
          const avatarUrl = review.user?.profilePictureUrl ? getFileUrl(review.user.profilePictureUrl) : null;
          const initials = review.user?.username?.charAt(0).toUpperCase() ?? '?';
          const date = review.createdAt
            ? new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
            : '';

          return (
            <div key={review.id} className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#660810]/40 border border-[#660810]/30 overflow-hidden flex items-center justify-center flex-shrink-0">
                    {avatarUrl
                      ? <img src={avatarUrl} alt={review.user?.username} className="w-full h-full object-cover" />
                      : <span className="text-xs font-bold text-white">{initials}</span>
                    }
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white leading-none">{review.user?.username ?? 'Anonymous'}</p>
                    <p className="text-xs text-brand-stone/40 mt-0.5">{date}</p>
                  </div>
                </div>
                <Stars rating={review.rating} />
              </div>
              {review.comment && (
                <p className="text-brand-stone/80 text-sm leading-relaxed">{review.comment}</p>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default ReviewList;
