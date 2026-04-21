import React from 'react';
import Navbar from '../../components/layout/Navbar';

const UserHome = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark-red/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome back</h1>
          <p className="text-brand-stone/80 text-lg">
            This is your secure dashboard. You have access as a registered USER.
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
