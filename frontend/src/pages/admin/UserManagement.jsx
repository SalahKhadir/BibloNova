import React, { useState, useEffect } from 'react';
import { FiTrash2, FiShield, FiUser, FiSearch } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '../../components/layout/Navbar';
import api, { getFileUrl } from '../../utils/api';

const RoleBadge = ({ role }) => (
  role === 'ADMIN'
    ? <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#660810]/30 text-[#d6c0b1] border border-[#660810]/40 uppercase tracking-wider">Admin</span>
    : <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-900/30 text-emerald-400 border border-emerald-800/40 uppercase tracking-wider">User</span>
);

const DeleteModal = ({ user, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} />
    <div className="relative bg-[#1a0505] border border-brand-deep-red/40 rounded-2xl w-full max-w-sm p-6 shadow-2xl">
      <h3 className="text-lg font-bold text-white mb-2">Delete User</h3>
      <p className="text-brand-stone/70 text-sm mb-6">
        Are you sure you want to delete <span className="text-white font-semibold">{user.username}</span>? This action cannot be undone.
      </p>
      <div className="flex justify-end gap-3">
        <button
          onClick={onCancel}
          className="px-5 py-2.5 rounded-xl text-sm font-medium text-brand-stone/70 hover:bg-white/5 border border-white/10 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-red-700 hover:bg-red-600 text-white transition-all"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deletingUser, setDeletingUser] = useState(null);
  const [togglingId, setTogglingId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      const data = res.data;
      setUsers(Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : []);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleRoleToggle = async (user) => {
    setTogglingId(user.id);
    const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
    try {
      await api.patch(`/admin/users/${user.id}/role`, { role: newRole });
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, role: newRole } : u));
      toast.success(`${user.username} is now ${newRole}`);
    } catch {
      toast.error('Failed to update role');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/admin/users/${deletingUser.id}`);
      setUsers(prev => prev.filter(u => u.id !== deletingUser.id));
      toast.success('User deleted');
    } catch {
      toast.error('Failed to delete user');
    } finally {
      setDeletingUser(null);
    }
  };

  const filtered = users.filter(u => {
    const term = search.toLowerCase();
    return (
      u.username?.toLowerCase().includes(term) ||
      u.email?.toLowerCase().includes(term) ||
      u.firstName?.toLowerCase().includes(term) ||
      u.lastName?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: { background: '#270707', color: '#f1ebeb', border: '1px solid rgba(102,8,16,0.3)' }
      }} />

      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">User Management</h1>
            <p className="text-brand-stone/70 mt-1">Manage accounts, roles, and access</p>
          </div>
          <div className="relative w-full md:w-72">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-stone/40" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-brand-stone/30 focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-brand-dark-red/80 backdrop-blur-xl border border-brand-deep-red/30 rounded-3xl shadow-[0_0_50px_rgba(102,8,16,0.1)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-deep-red/30 text-brand-stone/80 text-sm uppercase tracking-wider bg-black/20">
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Email</th>
                  <th className="px-6 py-4 font-medium">Role</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-deep-red/20">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-brand-stone/60">
                      <div className="flex justify-center items-center gap-3">
                        <div className="w-6 h-6 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin" />
                        Loading users...
                      </div>
                    </td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-brand-stone/60">
                      {search ? 'No users match your search.' : 'No users found.'}
                    </td>
                  </tr>
                ) : (
                  filtered.map(u => {
                    const initials = `${u.firstName?.charAt(0) ?? ''}${u.lastName?.charAt(0) ?? ''}`.toUpperCase() || u.username?.charAt(0).toUpperCase();
                    const fullName = [u.firstName, u.lastName].filter(Boolean).join(' ') || u.username;
                    const joinDate = u.createdAt
                      ? new Date(u.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
                      : '—';

                    return (
                      <tr key={u.id} className="hover:bg-white/5 transition-colors">
                        {/* Avatar + name */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-[#660810]/40 border border-[#660810]/30 flex items-center justify-center overflow-hidden flex-shrink-0">
                              {u.profilePictureUrl ? (
                                <img src={getFileUrl(u.profilePictureUrl)} alt={u.username} className="w-full h-full object-cover" />
                              ) : (
                                <span className="text-xs font-bold text-white">{initials}</span>
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-white">{fullName}</p>
                              <p className="text-xs text-brand-stone/40">@{u.username}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-brand-stone/70 font-mono">{u.email}</td>
                        <td className="px-6 py-4"><RoleBadge role={u.role} /></td>
                        <td className="px-6 py-4 text-sm text-brand-stone/60">{joinDate}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleRoleToggle(u)}
                              disabled={togglingId === u.id}
                              title={u.role === 'ADMIN' ? 'Demote to User' : 'Promote to Admin'}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all disabled:opacity-50
                                text-brand-stone/60 border-white/10 hover:text-white hover:bg-white/10"
                            >
                              {togglingId === u.id ? (
                                <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              ) : u.role === 'ADMIN' ? (
                                <><FiUser className="w-3.5 h-3.5" /> Make User</>
                              ) : (
                                <><FiShield className="w-3.5 h-3.5" /> Make Admin</>
                              )}
                            </button>
                            <button
                              onClick={() => setDeletingUser(u)}
                              className="p-2 text-brand-stone/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                            >
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Footer count */}
          {!loading && filtered.length > 0 && (
            <div className="px-6 py-3 border-t border-brand-deep-red/20 text-xs text-brand-stone/40">
              Showing {filtered.length} of {users.length} users
            </div>
          )}
        </div>
      </div>

      {deletingUser && (
        <DeleteModal
          user={deletingUser}
          onConfirm={handleDelete}
          onCancel={() => setDeletingUser(null)}
        />
      )}
    </div>
  );
};

export default UserManagement;
