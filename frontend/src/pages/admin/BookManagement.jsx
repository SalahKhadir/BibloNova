import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { toast, Toaster } from 'react-hot-toast';
import { FiEdit2, FiTrash2, FiPlus, FiX } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';

const BookManagement = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  const { user } = useAuth();
  const token = localStorage.getItem('token');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isbn: '',
    publicationDate: '',
    authors: [],
    categories: []
  });
  
  const [files, setFiles] = useState({
    cover: null,
    pdf: null
  });

  const availableCategories = [
    { id: 1, name: 'Science Fiction' },
    { id: 2, name: 'Fantasy' },
    { id: 3, name: 'Comedy' },
    { id: 4, name: 'History' },
  ];
  
  const availableAuthors = [
    { id: 1, name: 'Douglas Adams' },
    { id: 2, name: 'J.R.R. Tolkien' },
    { id: 3, name: 'Isaac Asimov' },
  ];

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/books', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Books API response:', res.data);
      // Safely handle different response structures
      const booksData = Array.isArray(res.data) ? res.data : (res.data?.content || res.data?.books || res.data?.data || []);
      setBooks(Array.isArray(booksData) ? booksData : []);
    } catch (error) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMultiSelect = (e) => {
    const { name, options } = e.target;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value);
      }
    }
    setFormData(prev => ({ ...prev, [name]: selected }));
  };

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    if (fileList.length > 0) {
      setFiles(prev => ({ ...prev, [name]: fileList[0] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('isbn', formData.isbn);
      data.append('publicationDate', formData.publicationDate);
      
      formData.authors.forEach(author => data.append('authorIds', author));
      formData.categories.forEach(category => data.append('categoryIds', category));

      if (files.cover) data.append('coverImage', files.cover);
      if (files.pdf) data.append('pdfFile', files.pdf);

      await axios.post('/api/books', data, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });

      toast.success('Book created successfully!');
      setIsModalOpen(false);
      resetForm();
      fetchBooks();
    } catch (error) {
      console.error('Error saving book:', error);
      toast.error(error.response?.data?.message || 'Failed to add book');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`/api/books/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Book deleted');
        fetchBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
        toast.error('Failed to delete book');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      isbn: '',
      publicationDate: '',
      authors: [],
      categories: []
    });
    setFiles({ cover: null, pdf: null });
  };

  return (
    <div className="min-h-screen bg-[#000000] text-brand-stone font-sans selection:bg-brand-deep-red selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#270707',
          color: '#f1ebeb',
          border: '1px solid rgba(102,8,16,0.3)'
        }
      }}/>
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Book Management</h1>
            <p className="text-brand-stone/70 mt-1">Manage library catalog, categories, and digital files</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#660810] hover:bg-[#660810]/80 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(102,8,16,0.4)]"
          >
            <FiPlus className="w-5 h-5" />
            Add New Book
          </button>
        </div>

        {/* Table */}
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
                  <th className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-deep-red/20">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-brand-stone/60">
                      <div className="flex justify-center items-center gap-3">
                        <div className="w-6 h-6 border-2 border-brand-deep-red border-t-transparent rounded-full animate-spin"></div>
                        Loading catalog...
                      </div>
                    </td>
                  </tr>
                ) : !Array.isArray(books) || books.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-brand-stone/60">
                      No books found in the system.
                    </td>
                  </tr>
                ) : (
                  books.map((book) => (
                    <tr key={book.id || book._id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="w-12 h-16 bg-black/40 rounded flex items-center justify-center overflow-hidden border border-white/10">
                          {book.coverImageUrl ? (
                            <img src={book.coverImageUrl} alt={book.title} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-xs text-brand-stone/40">No img</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-white">{book.title}</td>
                      <td className="px-6 py-4 text-sm text-brand-stone/80">{book.isbn}</td>
                      <td className="px-6 py-4 text-sm text-brand-stone/80">
                        {Array.isArray(book.authors) ? book.authors.map(a => typeof a === 'object' ? a.fullName : a).join(', ') : book.authors}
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
                      <td className="px-6 py-4 text-right space-x-3">
                        <button className="p-2 text-brand-stone/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                          <FiEdit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(book.id || book._id)}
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
      </div>

      {/* Add Book Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => !uploading && setIsModalOpen(false)}></div>
          <div className="relative bg-[#1a0505] border border-brand-deep-red/40 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-[#1a0505]/90 backdrop-blur border-b border-brand-deep-red/20 px-6 py-4 flex justify-between items-center z-10">
              <h2 className="text-xl font-bold text-white">Add New Book</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                disabled={uploading}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
              >
                <FiX className="w-5 h-5 text-brand-stone" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-brand-stone/80">Title</label>
                  <input 
                    type="text" name="title" required
                    value={formData.title} onChange={handleInputChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red focus:ring-1 focus:ring-brand-deep-red"
                    placeholder="Enter book title"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-brand-stone/80">Description</label>
                  <textarea 
                    name="description" rows="3" required
                    value={formData.description} onChange={handleInputChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red focus:ring-1 focus:ring-brand-deep-red resize-none"
                    placeholder="Brief synopsis or description"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">ISBN</label>
                  <input 
                    type="text" name="isbn" required
                    value={formData.isbn} onChange={handleInputChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red"
                    placeholder="ISBN-10 or ISBN-13"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">Publication Date</label>
                  <input 
                    type="date" name="publicationDate" required
                    value={formData.publicationDate} onChange={handleInputChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">Authors</label>
                  <select 
                    multiple name="authors" required
                    value={formData.authors} onChange={handleMultiSelect}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red h-32"
                  >
                    {availableAuthors.map(a => <option key={a.id} value={a.id} className="p-1">{a.name}</option>)}
                  </select>
                  <p className="text-xs text-brand-stone/50">Hold Ctrl/Cmd to select multiple</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">Categories</label>
                  <select 
                    multiple name="categories" required
                    value={formData.categories} onChange={handleMultiSelect}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-deep-red h-32"
                  >
                    {availableCategories.map(c => <option key={c.id} value={c.id} className="p-1">{c.name}</option>)}
                  </select>
                  <p className="text-xs text-brand-stone/50">Hold Ctrl/Cmd to select multiple</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">Cover Image</label>
                  <input 
                    type="file" name="cover" accept="image/*" required
                    onChange={handleFileChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-2 text-sm text-brand-stone/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-deep-red file:text-white hover:file:bg-brand-deep-red/80 cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-stone/80">PDF Document</label>
                  <input 
                    type="file" name="pdf" accept="application/pdf" required
                    onChange={handleFileChange}
                    className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-2 text-sm text-brand-stone/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-deep-red file:text-white hover:file:bg-brand-deep-red/80 cursor-pointer"
                  />
                </div>

              </div>

              <div className="pt-6 border-t border-brand-deep-red/20 flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={uploading}
                  className="px-6 py-3 rounded-xl font-medium text-brand-stone/80 hover:bg-white/5 transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex items-center gap-2 bg-[#660810] hover:bg-[#660810]/80 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(102,8,16,0.3)] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {uploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Uploading...
                    </>
                  ) : (
                    'Save Book'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookManagement;
