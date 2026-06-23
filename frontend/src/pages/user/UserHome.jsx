import React, { useState, useEffect, useMemo } from 'react';
import { LuSearch as Search, LuSparkles as Sparkles } from 'react-icons/lu';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BookCard from '../../components/book/BookCard';
import RecommendationsSection from '../../components/book/RecommendationsSection';
import api from '../../utils/api';

const UserHome = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await api.get('/books?size=1000');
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

  const categories = useMemo(() => {
    const cats = new Set(["All"]);
    books.forEach(b => {
      const cat = Array.isArray(b.categories) && b.categories.length > 0
        ? (typeof b.categories[0] === 'object' ? b.categories[0].name : b.categories[0])
        : b.genre || 'General';
      if (cat) cats.add(cat);
    });
    return Array.from(cats);
  }, [books]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((b) => {
      const bCat = Array.isArray(b.categories) && b.categories.length > 0
        ? (typeof b.categories[0] === 'object' ? b.categories[0].name : b.categories[0])
        : b.genre || 'General';
      const matchCat = category === "All" || bCat === category;
      const matchQ =
        !q ||
        b.title?.toLowerCase().includes(q) ||
        (b.author?.name || b.author || "").toLowerCase().includes(q) ||
        (Array.isArray(b.authors) && b.authors.some(a => (a.name || a.fullName || a).toLowerCase().includes(q)));
      return matchCat && matchQ;
    });
  }, [category, query, books]);

  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white">
      <Navbar />

      {/* <RecommendationsSection /> */}

      <section className="mx-auto max-w-7xl px-6 py-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl font-bold">Your Library</h2>
            <p className="text-sm text-gray-400 mt-1">
              {loading ? "Loading..." : `${visible.length} ${visible.length === 1 ? "title" : "titles"} available`}
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles or authors..."
              className="w-full rounded-md border border-white/10 bg-[#111111] pl-9 pr-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:border-[#800020]/60 focus:shadow-[0_0_0_3px_rgba(128,0,32,0.15)] transition text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((c) => {
            const active = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={[
                  "px-4 py-1.5 rounded-full text-xs uppercase tracking-[0.15em] border transition font-medium",
                  active
                    ? "border-[#800020]/60 bg-[#800020]/15 text-[#ff4d4d] shadow-[0_0_20px_-8px_rgba(255,77,77,0.6)]"
                    : "border-white/10 bg-[#111111] text-gray-400 hover:text-white hover:border-[#800020]/40",
                ].join(" ")}
              >
                {c}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20 text-gray-400">
            <div className="w-8 h-8 border-2 border-[#800020] border-t-transparent rounded-full animate-spin"></div>
            <span className="ml-3">Loading catalog...</span>
          </div>
        ) : visible.length === 0 ? (
          <div className="border border-dashed border-white/20 rounded-xl py-20 text-center text-gray-400">
            No titles match your filters.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {visible.map((book) => (
              <BookCard key={book.id || book._id} book={book} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};

export default UserHome;
