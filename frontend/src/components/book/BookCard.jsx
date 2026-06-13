import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuBookOpen as BookOpen, LuHeart as Heart } from 'react-icons/lu';
import { getFileUrl } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const BookCard = ({ book, badge }) => {
  const navigate = useNavigate();
  // We can add a simple local state for favorite toggling just for the visual effect if needed, 
  // or rely on a parent component. For this clone we'll just mock it visually if not provided.
  const [favorite, setFavorite] = useState(false);

  const authorName = Array.isArray(book.authors) && book.authors.length > 0 
    ? (book.authors[0].name || book.authors[0].fullName || book.authors[0])
    : (book.author?.name || book.author || 'Unknown Author');

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorite(!favorite);
  };

  return (
    <div className="group relative">
      <div className="relative overflow-hidden rounded-lg border border-white/10 shadow-[0_0_30px_rgba(128,0,32,0.15)] group-hover:shadow-[0_0_40px_rgba(255,77,77,0.2)] transition-shadow bg-[#111]">
        <Link to={`/collection/${book.id || book._id}`} className="block relative aspect-[2/3]">
          {book.coverImageUrl ? (
            <img 
              src={getFileUrl(book.coverImageUrl)} 
              alt={book.title}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x600/111/444?text=No+Cover'; }}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#800020]/40 to-[#1a0a0a]" />
          )}
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.05),transparent_55%)] pointer-events-none" />
          
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
            <p className="font-display text-lg leading-tight text-white line-clamp-2 font-bold">
              {book.title}
            </p>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-t from-[#111111]/95 via-[#111111]/80 to-[#111111]/50 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button 
              onClick={(e) => {
                e.preventDefault();
                navigate(`/collection/${book.id || book._id}`);
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[#800020] px-4 py-2 text-xs uppercase tracking-wider text-white hover:bg-[#b3002d] transition font-semibold"
            >
              <BookOpen className="h-3.5 w-3.5" /> Read Now
            </button>
            <button
              onClick={handleToggleFavorite}
              className={[
                "inline-flex items-center gap-2 rounded-md border px-4 py-2 text-xs uppercase tracking-wider transition font-medium",
                favorite
                  ? "border-[#800020]/60 bg-[#800020]/15 text-[#ff4d4d]"
                  : "border-white/20 bg-[#1a0a0a]/60 text-white hover:border-[#800020]/60 hover:text-[#ff4d4d]",
              ].join(" ")}
            >
              <Heart className={`h-3.5 w-3.5 ${favorite ? "fill-current" : ""}`} />
              {favorite ? "Favorited" : "Add to Fav"}
            </button>
          </div>

          {favorite && (
            <div className="absolute top-2 right-2 h-7 w-7 rounded-full bg-[#800020]/40 border border-[#800020]/60 backdrop-blur flex items-center justify-center pointer-events-none">
              <Heart className="h-3.5 w-3.5 fill-[#ff4d4d] text-[#ff4d4d]" />
            </div>
          )}
          
          {badge && (
            <div className="absolute top-2 left-2 z-10 pointer-events-none">
              {badge}
            </div>
          )}
        </Link>
      </div>
      <div className="mt-3 px-1">
        <p className="text-sm text-white truncate font-medium">{book.title}</p>
        <p className="text-xs text-gray-400 truncate">{authorName}</p>
      </div>
    </div>
  );
};

export default BookCard;
