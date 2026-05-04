import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';
import BookCard from '../../components/book/BookCard';
import api from '../../utils/api';

const UserHome = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get('/books');
        const booksData = Array.isArray(res.data) ? res.data : (res.data?.content || res.data?.books || res.data?.data || []);
        setBooks(Array.isArray(booksData) ? booksData : []);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-brand-dark-red/80 backdrop-blur-xl border border-white/5 rounded-3xl p-8 shadow-2xl mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">Welcome back{user?.username ? `, ${user.username}` : ''}</h1>
          <p className="text-brand-stone/80 text-lg">
            This is your secure dashboard. Explore the library catalog below.
          </p>
        </div>

        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mb-8">Available Books</h2>
          {loading ? (
            <div className="flex justify-center items-center py-20 text-brand-stone/60">
              <div className="w-8 h-8 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-3">Loading catalog...</span>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-20 text-brand-stone/60 bg-white/5 rounded-2xl border border-white/10">
              No books currently available.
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
    </div>
  );
};

export default UserHome;
