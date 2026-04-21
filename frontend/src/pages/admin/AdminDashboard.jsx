import React from 'react';
import Navbar from '../../components/layout/Navbar';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark-red/80 backdrop-blur-xl border border-brand-deep-red/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(102,8,16,0.1)]">
          <div className="flex items-center space-x-4 mb-6">
            <div className="bg-brand-deep-red w-12 h-12 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight">Admin System</h1>
              <p className="text-brand-stone/70 mt-1">Global platform overview</p>
            </div>
          </div>
          
          <p className="text-lg text-brand-stone/80 border-t border-white/10 pt-6">
            You are viewing this secure panel because you possess the <strong>ADMIN</strong> role.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;