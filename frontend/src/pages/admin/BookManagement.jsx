import React, { useState, useEffect } from 'react';
import { FiPlus, FiSearch } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/layout/Navbar';
import BookTable from '../../components/admin/BookTable';
import AddBookModal from '../../components/admin/AddBookModal';
import AddAuthorModal from '../../components/admin/AddAuthorModal';
import api from '../../utils/api';

const BookManagement = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isAddAuthorOpen, setIsAddAuthorOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const { user } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isbn: '',
    publicationDate: '',
    authorIds: [],
    categoryIds: []
  });
  
  const [files, setFiles] = useState({
    cover: null,
    pdf: null
  });

  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableAuthors, setAvailableAuthors] = useState([]);

  useEffect(() => {
    api.get('/authors').then(r => setAvailableAuthors(r.data)).catch(() => toast.error('Failed to load authors'));
    api.get('/categories').then(r => setAvailableCategories(r.data)).catch(() => toast.error('Failed to load categories'));
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      if (currentPage !== 0) setCurrentPage(0); // Reset page when query changes
    }, 400);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  useEffect(() => {
    fetchBooks();
  }, [currentPage, debouncedQuery]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      let response;
      if (debouncedQuery.trim()) {
        response = await api.get(`/books/admin/search?q=${encodeURIComponent(debouncedQuery)}`);
      } else {
        response = await api.get(`/books?page=${currentPage}&size=10`);
      }
      const data = response.data;
      setBooks(Array.isArray(data?.content) ? data.content : Array.isArray(data) ? data : []);
      if (data?.totalPages !== undefined) {
        setTotalPages(data.totalPages);
      } else {
        setTotalPages(1);
      }
    } catch (error) {
      toast.error('Failed to load books');
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setFormData({
      title: book.title || '',
      description: book.description || '',
      isbn: book.isbn || '',
      publicationDate: book.publicationDate || '',
      authorIds: Array.isArray(book.authors) ? book.authors.map(a => a.id) : [],
      categoryIds: Array.isArray(book.categories) ? book.categories.map(c => c.id) : [],
    });
    setFiles({ cover: null, pdf: null });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      const bookMetadata = {
        title: formData.title,
        description: formData.description,
        isbn: formData.isbn,
        publicationDate: formData.publicationDate,
        authorIds: formData.authorIds,
        categoryIds: formData.categoryIds,
      };

      const data = new FormData();
      data.append('book', new Blob([JSON.stringify(bookMetadata)], { type: 'application/json' }));
      if (files.cover) data.append('coverImage', files.cover);
      if (files.pdf) data.append('pdfFile', files.pdf);

      if (editingBook) {
        await api.put(`/books/${editingBook.id}`, data);
        toast.success('Book updated successfully');
      } else {
        await api.post('/books', data);
        toast.success('Book created successfully');
      }
      fetchBooks();
      setIsModalOpen(false);
      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create book');
    } finally {
      setUploading(false);
    }
  };

  const handleAuthorCreated = async ({ fullName, bio }) => {
    const res = await api.post('/authors', { fullName, bio });
    const newAuthor = res.data;
    setAvailableAuthors(prev => [...prev, newAuthor]);
    setFormData(prev => ({ ...prev, authorIds: [...prev.authorIds, newAuthor.id] }));
    toast.success(`Author "${newAuthor.fullName}" added and selected`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await api.delete(`/books/${id}`);
        toast.success('Book deleted successfully');
        fetchBooks();
      } catch (error) {
        toast.error('Failed to delete book');
      }
    }
  };

  const resetForm = () => {
    setEditingBook(null);
    setFormData({
      title: '',
      description: '',
      isbn: '',
      publicationDate: '',
      authorIds: [],
      categoryIds: []
    });
    setFiles({ cover: null, pdf: null });
  };

  const [authorDropdownOpen, setAuthorDropdownOpen] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  const [authorSearchTerm, setAuthorSearchTerm] = useState('');
  const [categorySearchTerm, setCategorySearchTerm] = useState('');

  const filteredAuthors = availableAuthors.filter(a =>
    (a.fullName ?? a.name ?? '').toLowerCase().includes(authorSearchTerm.toLowerCase())
  );

  const filteredCategories = availableCategories.filter(c =>
    c.name.toLowerCase().includes(categorySearchTerm.toLowerCase())
  );

  const toggleAuthorSelection = (id) => {
    setFormData(prev => ({
      ...prev,
      authorIds: prev.authorIds.includes(id)
        ? prev.authorIds.filter(aId => aId !== id)
        : [...prev.authorIds, id]
    }));
  };

  const toggleCategorySelection = (id) => {
    setFormData(prev => ({
      ...prev,
      categoryIds: prev.categoryIds.includes(id)
        ? prev.categoryIds.filter(cId => cId !== id)
        : [...prev.categoryIds, id]
    }));
  };

  return (
    <div className="min-h-screen bg-[#1a0a0a] text-white font-sans selection:bg-red-900 selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#270707',
          color: '#f1ebeb',
          border: '1px solid rgba(102,8,16,0.3)'
        }
      }}/>
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Book Management</h1>
            <p className="text-brand-stone/70 mt-1">Manage library catalog, categories, and digital files</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="relative w-full sm:w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="h-4 w-4 text-brand-stone/50" />
              </div>
              <input
                type="text"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 border border-white/10 rounded-xl leading-5 bg-[#111111] text-white placeholder-brand-stone/50 focus:outline-none focus:border-[#800020] focus:ring-1 focus:ring-[#800020] sm:text-sm transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)]"
              />
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#800020] hover:bg-[#b3002d] text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(128,0,32,0.4)] whitespace-nowrap"
            >
              <FiPlus className="w-5 h-5" />
              Add New Book
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-4 border-[#800020] border-t-transparent rounded-full animate-spin" />
          </div>
        ) : books.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-[#111111] border border-white/10 rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <FiSearch className="w-12 h-12 text-brand-stone/30 mb-4" />
            <p className="text-brand-stone/60 font-medium">No books found matching your query.</p>
          </div>
        ) : (
          <BookTable 
            books={books} 
            loading={loading} 
            onEdit={handleEdit}
            onDelete={handleDelete} 
          />
        )}

        {/* Pagination Controls */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-between items-center mt-8 bg-[#111111] border border-white/10 px-6 py-4 rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <button
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="px-5 py-2 bg-[#1a0a0a] border border-white/10 rounded-lg text-sm font-semibold text-brand-stone hover:text-white hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Previous
            </button>
            <span className="text-sm font-medium text-brand-stone/80 tracking-wide">
              Page <strong className="text-white">{currentPage + 1}</strong> of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1}
              className="px-5 py-2 bg-[#1a0a0a] border border-white/10 rounded-lg text-sm font-semibold text-brand-stone hover:text-white hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
            >
              Next
            </button>
          </div>
        )}
      </div>

      <AddBookModal 
        isOpen={isModalOpen}
        isEditMode={!!editingBook}
        onClose={() => { if (!uploading) { setIsModalOpen(false); resetForm(); } }}
        onSubmit={handleSubmit}
        formData={formData}
        handleInputChange={handleInputChange}
        handleFileChange={handleFileChange}
        uploading={uploading}
        onOpenAddAuthor={() => setIsAddAuthorOpen(true)}
        authorDropdownOpen={authorDropdownOpen}
        setAuthorDropdownOpen={setAuthorDropdownOpen}
        authorSearchTerm={authorSearchTerm}
        setAuthorSearchTerm={setAuthorSearchTerm}
        filteredAuthors={filteredAuthors}
        allAuthors={availableAuthors}
        toggleAuthorSelection={toggleAuthorSelection}
        categoryDropdownOpen={categoryDropdownOpen}
        setCategoryDropdownOpen={setCategoryDropdownOpen}
        categorySearchTerm={categorySearchTerm}
        setCategorySearchTerm={setCategorySearchTerm}
        availableCategories={filteredCategories}
        allCategories={availableCategories}
        toggleCategorySelection={toggleCategorySelection}
      />

      <AddAuthorModal
        isOpen={isAddAuthorOpen}
        onClose={() => setIsAddAuthorOpen(false)}
        onAuthorCreated={handleAuthorCreated}
      />
    </div>
  );
};

export default BookManagement;
