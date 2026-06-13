import React, { useState, useEffect } from 'react';
import { LuHeart as Heart } from 'react-icons/lu';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BookCard from '../../components/book/BookCard';
import api from '../../utils/api';

const Favorites = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/favorites')
      .then(res => {
        const data = res.data;
        setBooks(Array.isArray(data) ? data : data?.content ?? []);
      })
      .catch(() => setBooks([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white flex flex-col">
      <Navbar />

      <main className="flex-grow pt-24 mx-auto max-w-7xl px-6 w-full pb-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#800020]/20 flex items-center justify-center border border-[#800020]/30 shadow-[0_0_15px_rgba(128,0,32,0.2)]">
            <Heart className="w-6 h-6 text-[#ff4d4d]" />
          </div>
          <div>
            <h1 className="font-display text-4xl font-extrabold text-white tracking-tight">My Favorites</h1>
            <p className="text-gray-400 text-sm mt-1">Books you've saved for later</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20 text-gray-400">
            <div className="w-8 h-8 border-2 border-[#800020] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 bg-[#111111] border border-white/10 rounded-3xl shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <Heart className="w-12 h-12 text-gray-600" />
            <p className="font-display text-2xl font-bold text-white">No favorites yet</p>
            <p className="text-gray-400 text-sm">Browse the collection and add books you love.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {books.map(book => (
              <BookCard key={book.id || book._id} book={book} />
            ))}
          </div>
        )}
      </main>

    </div>
  );
};

export default Favorites;
