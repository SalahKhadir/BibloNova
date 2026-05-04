import React, { useState } from 'react';
import { FiStar, FiSend } from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(star => (
      <button
        key={star}
        type="button"
        onClick={() => onChange(star)}
        className="transition-transform hover:scale-110 active:scale-95"
      >
        <FiStar
          size={22}
          className={star <= value ? 'fill-amber-400 text-amber-400' : 'text-brand-stone/30'}
        />
      </button>
    ))}
  </div>
);

const ReviewForm = ({ bookId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) { toast.error('Please select a rating'); return; }
    setSubmitting(true);
    try {
      await api.post('/reviews', { bookId, rating, comment });
      toast.success('Review submitted!');
      setRating(0);
      setComment('');
      onReviewSubmitted?.();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit review';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
      <h3 className="text-xs uppercase tracking-widest text-brand-stone/40 mb-4">Write a Review</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-3">
          <StarPicker value={rating} onChange={setRating} />
          {rating > 0 && (
            <span className="text-xs text-brand-stone/50">{['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][rating]}</span>
          )}
        </div>
        <textarea
          rows={3}
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Share your thoughts about this book..."
          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-brand-stone/30 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] resize-none"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting || rating === 0}
            className="flex items-center gap-2 bg-[#660810] hover:bg-[#7a0a13] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
          >
            {submitting
              ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</>
              : <><FiSend size={14} /> Submit Review</>
            }
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
