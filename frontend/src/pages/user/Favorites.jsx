import React, { useState, useEffect } from 'react';
import { FiHeart } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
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
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-[#660810]/20 flex items-center justify-center">
            <FiHeart className="w-5 h-5 text-[#d6c0b1]" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">My Favorites</h1>
            <p className="text-brand-stone/50 text-sm mt-0.5">Books you've saved for later</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin" />
          </div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 bg-white/5 border border-white/10 rounded-3xl">
            <FiHeart className="w-12 h-12 text-brand-stone/20" />
            <p className="text-xl font-semibold text-white">No favorites yet!</p>
            <p className="text-brand-stone/50 text-sm">Browse the collection and add books you love.</p>
          </div>
        ) : (
          <div className="card-grid">
            {books.map(book => (
              <BookCard key={book.id || book._id} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
