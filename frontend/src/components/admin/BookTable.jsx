import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { getFileUrl } from '../../utils/api';

const BookTable = ({ books, loading, onEdit, onDelete }) => {
  return (
    <div className="bg-brand-dark-red/80 backdrop-blur-xl border border-brand-deep-red/30 rounded-3xl shadow-[0_0_50px_rgba(102,8,16,0.1)] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-brand-deep-red/30 text-brand-stone/80 text-sm uppercase tracking-wider bg-black/20">
              <th className="px-6 py-4 font-medium">Cover</th>
              <th className="px-6 py-4 font-medium">Title</th>
              <th className="px-6 py-4 font-medium">ISBN</th>
              <th className="px-6 py-4 font-medium">Authors</th>
              <th className="px-6 py-4 font-medium">Categories</th>
              <th className="px-6 py-4 font-medium">PDF</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-deep-red/20">
            {loading ? (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-brand-stone/60">
                  <div className="flex justify-center items-center gap-3">
                    <div className="w-6 h-6 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin"></div>
                    Loading catalog...
                  </div>
                </td>
              </tr>
            ) : !Array.isArray(books) || books.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-brand-stone/60">
                  No books found in the system.
                </td>
              </tr>
            ) : (
              books.map((book) => (
                <tr key={book.id || book._id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="w-12 h-16 bg-black/40 rounded flex items-center justify-center overflow-hidden border border-white/10">
                      {(book.coverImageUrl || book.coverUrl) ? (
                        <img 
                          src={getFileUrl(book.coverImageUrl || book.coverUrl)} 
                          alt={book.title} 
                          className="w-full h-full object-cover" 
                          onError={(e) => {
                            e.target.onerror = null; 
                            e.target.src = 'https://placehold.co/150x200?text=No+Cover';
                          }}
                        />
                      ) : (
                        <span className="text-xs text-brand-stone/40">No img</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{book.title}</td>
                  <td className="px-6 py-4 text-sm text-brand-stone/80">{book.isbn}</td>
                  <td className="px-6 py-4 text-sm text-brand-stone/80">
                    {Array.isArray(book.authors) ? book.authors.map(a => typeof a === 'object' ? (a.name ?? a.fullName) : a).join(', ') : book.authors}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex flex-wrap gap-1">
                      {(Array.isArray(book.categories) ? book.categories : []).map((cat, i) => (
                        <span key={i} className="px-2 py-0.5 bg-brand-deep-red/20 border border-brand-deep-red/30 rounded text-xs">
                          {typeof cat === 'object' ? cat.name : cat}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {(book.pdfFileUrl || book.pdfUrl) ? (
                      <a 
                        href={getFileUrl(book.pdfFileUrl || book.pdfUrl)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-brand-deep-red hover:text-white transition-colors underline"
                      >
                        View PDF
                      </a>
                    ) : (
                      <span className="text-xs text-brand-stone/40">No PDF</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right space-x-3">
                    <button 
                      onClick={() => onEdit(book)}
                      className="p-2 text-brand-stone/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete(book.id || book._id)}
                      className="p-2 text-brand-stone/60 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookTable;
