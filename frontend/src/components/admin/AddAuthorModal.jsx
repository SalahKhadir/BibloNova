import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';

const AddAuthorModal = ({ isOpen, onClose, onAuthorCreated }) => {
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await onAuthorCreated({ fullName, bio });
      setFullName('');
      setBio('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create author');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-md shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
          <h3 className="text-lg font-bold text-white">New Author</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            <FiX className="w-5 h-5 text-brand-stone" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <p className="text-red-400 bg-red-900/30 border border-red-800/40 rounded-xl px-4 py-3 text-sm">
              {error}
            </p>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-stone/80">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              placeholder="e.g. Gabriel García Márquez"
              className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white placeholder-brand-stone/30 focus:outline-none focus:border-brand-deep-red focus:ring-1 focus:ring-brand-deep-red"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-brand-stone/80">Bio <span className="text-brand-stone/40">(optional)</span></label>
            <textarea
              rows="3"
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Short biography..."
              className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white placeholder-brand-stone/30 focus:outline-none focus:border-brand-deep-red focus:ring-1 focus:ring-brand-deep-red resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-sm font-medium text-brand-stone/70 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 bg-[#660810] hover:bg-[#7a0a13] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-[0_0_15px_rgba(102,8,16,0.3)] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
              ) : 'Create Author'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAuthorModal;
