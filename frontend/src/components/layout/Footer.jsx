import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 mt-32 bg-[#1a0a0a] relative z-10">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row gap-4 items-center justify-between text-sm text-gray-500">
        <p className="font-display text-base text-white">
          Biblio<span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff4d4d] to-[#800020]">Nova</span>
          <span className="ml-3 text-xs text-gray-500 font-sans">© {new Date().getFullYear()} — A sanctuary for modern readers.</span>
        </p>
        <div className="flex gap-6">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <Link to="/login" className="hover:text-white transition-colors">Sign in</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
