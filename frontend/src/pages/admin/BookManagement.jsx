import React, { useState, useEffect } from 'react';
import { FiPlus } from 'react-icons/fi';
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
    fetchBooks();
    api.get('/authors').then(r => setAvailableAuthors(r.data)).catch(() => toast.error('Failed to load authors'));
    api.get('/categories').then(r => setAvailableCategories(r.data)).catch(() => toast.error('Failed to load categories'));
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await api.get('/books');
      const data = response.data;
      setBooks(Array.isArray(data) ? data : Array.isArray(data?.content) ? data.content : Array.isArray(data?.data) ? data.data : []);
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

        <BookTable 
          books={books} 
          loading={loading} 
          onEdit={handleEdit}
          onDelete={handleDelete} 
        />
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
