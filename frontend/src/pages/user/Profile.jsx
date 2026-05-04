import React, { useState, useEffect, useRef } from 'react';
import { FiEdit2, FiCheck, FiX, FiCamera, FiBook, FiStar, FiHeart } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext';
import api, { getFileUrl } from '../../utils/api';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [usernameError, setUsernameError] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    bio: '',
  });

  const fetchProfile = () => {
    api.get('/users/profile')
      .then(res => {
        setProfile(res.data);
        setFormData({
          firstName: res.data.firstName || '',
          lastName: res.data.lastName || '',
          username: res.data.username || '',
          bio: res.data.bio || '',
        });
      })
      .catch(() => toast.error('Failed to load profile'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProfile();
    api.get('/users/profile/stats')
      .then(res => setStats(res.data))
      .catch(() => {})
      .finally(() => setStatsLoading(false));
  }, []);

  const handleSave = async () => {
    setUsernameError('');
    setSaving(true);
    try {
      const data = new FormData();
      data.append('firstName', formData.firstName || '');
      data.append('lastName', formData.lastName || '');
      data.append('username', formData.username || '');
      data.append('bio', formData.bio || '');
      if (selectedFile) data.append('file', selectedFile);

      const res = await api.put('/users/profile', data);
      updateUser(res.data);
      setSelectedFile(null);
      setEditMode(false);
      toast.success('Profile updated');
      fetchProfile();
    } catch (err) {
      const status = err.response?.status;
      const msg = err.response?.data?.message || err.response?.data || '';
      if (status === 400 && typeof msg === 'string' && msg.toLowerCase().includes('username') && msg.toLowerCase().includes('taken')) {
        setUsernameError(msg);
      } else if (status === 400 && msg) {
        toast.error(typeof msg === 'string' ? msg : 'Invalid request');
      } else {
        toast.error('Failed to save changes');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setUsernameError('');
    setFormData({
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      username: profile.username || '',
      bio: profile.bio || '',
    });
    setEditMode(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    // Show a local preview immediately
    setProfile(prev => ({ ...prev, profilePictureUrl: URL.createObjectURL(file) }));
  };

  const avatarUrl = getFileUrl(profile?.profilePictureUrl);
  const initials = profile
    ? `${profile.firstName?.charAt(0) ?? ''}${profile.lastName?.charAt(0) ?? ''}`.toUpperCase() || profile.username?.charAt(0).toUpperCase()
    : '';

  const joinDate = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
    : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#000000] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#660810] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-[#660810] selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: { background: '#270707', color: '#f1ebeb', border: '1px solid rgba(102,8,16,0.3)' }
      }} />

      <div className="pt-28 pb-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Main Profile Card ── */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.5)] overflow-hidden">

          {/* Cover strip */}
          <div className="h-28 bg-gradient-to-r from-[#660810] via-[#3d0b0b] to-[#000000]" />

          {/* Avatar + header actions */}
          <div className="px-8 pb-8">
            <div className="flex items-end justify-between -mt-14 mb-6">

              {/* Avatar */}
              <div className="relative group">
                <div className="w-24 h-24 rounded-2xl border-4 border-[#000000] overflow-hidden bg-[#270707] flex items-center justify-center shadow-xl">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover"
                      onError={e => { e.target.onerror = null; e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <span className="text-2xl font-bold text-white">{initials}</span>
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <FiCamera className="w-5 h-5 text-white" />
                </button>
                {selectedFile && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#660810] border-2 border-[#000000]" />
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarChange}
                />
              </div>

              {/* Edit / Save / Cancel */}
              <div className="flex items-center gap-2 mb-1">
                {editMode ? (
                  <>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-brand-stone/70 hover:bg-white/5 border border-white/10 transition-all"
                    >
                      <FiX size={14} /> Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={saving}
                      className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold bg-[#660810] hover:bg-[#7a0a13] text-white transition-all shadow-[0_0_15px_rgba(102,8,16,0.4)] disabled:opacity-60 active:scale-[0.98]"
                    >
                      {saving
                        ? <><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
                        : <><FiCheck size={14} /> Save Changes</>
                      }
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditMode(true)}
                    className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-medium text-brand-stone/80 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all active:scale-[0.98]"
                  >
                    <FiEdit2 size={14} /> Edit Profile
                  </button>
                )}
              </div>
            </div>

            {/* Name & join date */}
            {editMode ? (
              <div className="grid grid-cols-2 gap-3 mb-4">
                <input
                  value={formData.firstName}
                  onChange={e => setFormData(p => ({ ...p, firstName: e.target.value }))}
                  placeholder="First Name"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810]"
                />
                <input
                  value={formData.lastName}
                  onChange={e => setFormData(p => ({ ...p, lastName: e.target.value }))}
                  placeholder="Last Name"
                  className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810]"
                />
                <div className="col-span-2 space-y-1">
                  <input
                    value={formData.username}
                    onChange={e => { setUsernameError(''); setFormData(p => ({ ...p, username: e.target.value })); }}
                    placeholder="Username"
                    className={`w-full bg-black/40 border rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 transition-colors ${
                      usernameError
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-white/10 focus:border-[#660810] focus:ring-[#660810]'
                    }`}
                  />
                  {usernameError && (
                    <p className="text-xs text-red-400 pl-1">{usernameError}</p>
                  )}
                </div>
                <input
                  value={profile?.email || ''}
                  disabled
                  className="col-span-2 bg-black/20 border border-white/5 rounded-xl px-4 py-2.5 text-brand-stone/40 text-sm cursor-not-allowed"
                  title="Email cannot be changed"
                />
              </div>
            ) : (
              <div className="mb-4">
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  {[profile?.firstName, profile?.lastName].filter(Boolean).join(' ') || profile?.username}
                </h1>
                <p className="text-brand-stone/50 text-sm mt-0.5">
                  @{profile?.username}{joinDate && <span className="ml-3">· Joined {joinDate}</span>}
                </p>
              </div>
            )}

            {/* Bio */}
            <div className="mb-6">
              {editMode ? (
                <textarea
                  rows={3}
                  value={formData.bio}
                  onChange={e => setFormData(p => ({ ...p, bio: e.target.value }))}
                  placeholder="Tell the world about yourself..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-brand-stone/90 text-sm placeholder-brand-stone/30 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810] resize-none"
                />
              ) : (
                <p className="text-brand-stone/70 text-sm leading-relaxed">
                  {profile?.bio || <span className="text-brand-stone/30 italic">No bio yet. Click Edit Profile to add one.</span>}
                </p>
              )}
            </div>

            {/* ── Stats Bar ── */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: FiBook, label: 'Books Read', value: stats?.booksReadCount, path: '/history' },
                { icon: FiStar, label: 'Reviews', value: stats?.reviewsCount, path: null },
                { icon: FiHeart, label: 'Favourites', value: stats?.favoritesCount, path: '/favorites' },
              ].map(({ icon: Icon, label, value, path }) => {
                const content = (
                  <div className={`bg-black/30 border border-white/5 rounded-2xl p-4 flex flex-col items-center gap-2 w-full ${
                    path ? 'hover:bg-white/5 hover:border-white/10 transition-all cursor-pointer' : ''
                  }`}>
                    <div className="w-9 h-9 rounded-xl bg-[#660810]/20 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#d6c0b1]" />
                    </div>
                    {statsLoading ? (
                      <div className="w-8 h-7 bg-white/10 rounded-lg animate-pulse" />
                    ) : (
                      <span className="text-2xl font-extrabold text-white">{value ?? '—'}</span>
                    )}
                    <span className="text-xs text-brand-stone/40 uppercase tracking-widest text-center">{label}</span>
                  </div>
                );
                return path ? (
                  <button key={label} onClick={() => navigate(path)} className="contents">
                    {content}
                  </button>
                ) : (
                  <div key={label}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Account Info Card ── */}
        <div className="mt-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
          <h2 className="text-xs uppercase tracking-widest text-brand-stone/40 mb-4">Account</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-sm text-brand-stone/50">Email</span>
              <span className="text-sm text-white font-mono">{profile?.email || '—'}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/5">
              <span className="text-sm text-brand-stone/50">Role</span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#660810]/20 text-[#d6c0b1] border border-[#660810]/30 uppercase tracking-wider">
                {profile?.role || 'USER'}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-brand-stone/50">Member since</span>
              <span className="text-sm text-white">{joinDate || '—'}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
