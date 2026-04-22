import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { FiArrowLeft, FiDownload, FiBookOpen, FiX, FiChevronLeft, FiChevronRight, FiHeart } from 'react-icons/fi';
import Navbar from '../../components/layout/Navbar';
import api, { getFileUrl } from '../../utils/api';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const PREVIEW_PAGE_LIMIT = 4;

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  // PDF state
  const [readerOpen, setReaderOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pdfWidth, setPdfWidth] = useState(600);

  const pdfUrl = book ? getFileUrl(book.pdfFileUrl || book.pdfUrl) : null;
  const coverUrl = book ? getFileUrl(book.coverImageUrl || book.coverUrl) : null;
  const authors = book
    ? (Array.isArray(book.authors)
        ? book.authors.map(a => (typeof a === 'object' ? (a.name ?? a.fullName) : a)).join(', ')
        : book.authors || 'Unknown Author')
    : '';

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch (error) {
        console.error('Error fetching book details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  // Resize PDF width based on container
  const pdfContainerRef = useCallback(node => {
    if (!node) return;
    const observer = new ResizeObserver(entries => {
      setPdfWidth(entries[0].contentRect.width);
    });
    observer.observe(node);
  }, []);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = `${book.title}.pdf`;
    a.target = '_blank';
    a.click();
  };

  const onDocumentLoadSuccess = ({ numPages }) => setNumPages(numPages);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#270707] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#660810] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-[#270707] text-brand-stone flex flex-col items-center justify-center gap-4">
        <p className="text-2xl font-bold">Book not found</p>
        <button onClick={() => navigate('/collection')} className="text-[#660810] hover:underline">
          Return to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#270707] text-brand-stone font-sans selection:bg-[#660810] selection:text-white">
      <Navbar />

      {/* ── Hero Section ── */}
      <div className="relative pt-16 overflow-hidden">
        {/* Blurred cover as ambient background */}
        {coverUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundImage: `url(${coverUrl})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#270707]/60 via-[#270707]/80 to-[#270707] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-0">
          <Link
            to="/collection"
            className="inline-flex items-center gap-2 text-brand-stone/60 hover:text-brand-stone transition-colors text-sm mb-10"
          >
            <FiArrowLeft size={16} /> Back to Collection
          </Link>

          {/* Split layout */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

            {/* ── Left: Cover ── */}
            <div className="w-full lg:w-[300px] xl:w-[340px] flex-shrink-0">
              <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)] border border-white/10">
                {coverUrl ? (
                  <img
                    src={coverUrl}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x600?text=No+Cover'; }}
                  />
                ) : (
                  <div className="w-full h-full bg-black/40 flex items-center justify-center text-brand-stone/30 text-sm">
                    No cover
                  </div>
                )}
              </div>
            </div>

            {/* ── Right: Info + Actions ── */}
            <div className="flex-1 flex flex-col lg:flex-row gap-10">

              {/* Book metadata */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-5">
                  {Array.isArray(book.categories) && book.categories.map((cat, i) => (
                    <span key={i} className="px-3 py-1 bg-[#660810]/30 text-[#d6c0b1] border border-[#660810]/40 rounded-full text-xs font-semibold uppercase tracking-widest">
                      {typeof cat === 'object' ? cat.name : cat}
                    </span>
                  ))}
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white leading-[1.05] tracking-tight mb-4">
                  {book.title}
                </h1>

                <p className="text-lg text-brand-stone/70 mb-8">
                  by <span className="text-brand-stone font-semibold">{authors}</span>
                </p>

                <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm mb-8 pb-8 border-b border-white/10">
                  <div>
                    <span className="text-brand-stone/40 block mb-1 uppercase tracking-wider text-xs">ISBN</span>
                    <span className="text-white font-mono">{book.isbn || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-brand-stone/40 block mb-1 uppercase tracking-wider text-xs">Published</span>
                    <span className="text-white">
                      {book.publicationDate ? new Date(book.publicationDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-brand-stone/40 mb-3">Synopsis</h3>
                  <p className="text-brand-stone/80 leading-relaxed text-[15px]">
                    {book.description || 'No description provided for this book.'}
                  </p>
                </div>
              </div>

              {/* ── Glassmorphism Action Panel ── */}
              <div className="lg:w-64 xl:w-72 flex-shrink-0">
                <div className="sticky top-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col gap-3">
                  <h4 className="text-xs uppercase tracking-widest text-brand-stone/40 mb-1">Actions</h4>

                  {pdfUrl && (
                    <>
                      <button
                        onClick={() => { setCurrentPage(1); setReaderOpen(true); }}
                        className="w-full flex items-center justify-center gap-2 bg-[#660810] hover:bg-[#7a0a13] text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-[0_0_20px_rgba(102,8,16,0.5)] hover:shadow-[0_0_30px_rgba(102,8,16,0.7)] active:scale-[0.98]"
                      >
                        <FiBookOpen size={16} /> Read Now
                      </button>

                      <button
                        onClick={() => { setCurrentPage(1); setPreviewOpen(true); }}
                        className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-brand-stone py-3.5 rounded-xl font-semibold text-sm transition-all border border-white/10 active:scale-[0.98]"
                      >
                        Preview (first {PREVIEW_PAGE_LIMIT} pages)
                      </button>

                      <button
                        onClick={handleDownload}
                        className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-brand-stone py-3.5 rounded-xl font-semibold text-sm transition-all border border-white/10 active:scale-[0.98]"
                      >
                        <FiDownload size={16} /> Download PDF
                      </button>
                    </>
                  )}

                  <button className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 text-brand-stone/60 hover:text-brand-stone py-3.5 rounded-xl font-semibold text-sm transition-all border border-white/10 active:scale-[0.98]">
                    <FiHeart size={16} /> Add to Favorites
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ── PDF Preview Strip (teaser) ── */}
      {previewOpen && pdfUrl && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Preview — first {PREVIEW_PAGE_LIMIT} pages</h2>
            <button onClick={() => setPreviewOpen(false)} className="text-brand-stone/50 hover:text-white transition-colors">
              <FiX size={20} />
            </button>
          </div>
          <div
            ref={pdfContainerRef}
            className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden p-4 flex flex-col items-center gap-4"
          >
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="py-12 text-brand-stone/50 text-sm">Loading PDF…</div>}
              error={<div className="py-12 text-red-400 text-sm">Failed to load PDF. Check that the backend is serving /uploads correctly.</div>}
            >
              {Array.from({ length: Math.min(PREVIEW_PAGE_LIMIT, numPages || 0) }, (_, i) => (
                <Page
                  key={i + 1}
                  pageNumber={i + 1}
                  width={pdfWidth - 32}
                  className="rounded-lg overflow-hidden shadow-lg"
                />
              ))}
            </Document>
            {numPages > PREVIEW_PAGE_LIMIT && (
              <div className="w-full text-center py-6 border-t border-white/10 mt-2">
                <p className="text-brand-stone/50 text-sm mb-3">Preview limited to {PREVIEW_PAGE_LIMIT} pages</p>
                <button
                  onClick={() => { setPreviewOpen(false); setCurrentPage(1); setReaderOpen(true); }}
                  className="bg-[#660810] hover:bg-[#7a0a13] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-all"
                >
                  Read Full Book
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Full-Screen Reader Modal ── */}
      {readerOpen && pdfUrl && (
        <div className="fixed inset-0 z-50 bg-[#0d0000] flex flex-col">
          {/* Reader Topbar */}
          <div className="flex items-center justify-between px-6 py-3 bg-[#1a0505]/90 backdrop-blur border-b border-white/10 flex-shrink-0">
            <span className="text-white font-semibold text-sm truncate max-w-xs">{book.title}</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-brand-stone/70 text-sm">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage <= 1}
                  className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-30 transition-colors"
                >
                  <FiChevronLeft size={18} />
                </button>
                <span>{currentPage} / {numPages ?? '…'}</span>
                <button
                  onClick={() => setCurrentPage(p => Math.min(numPages || p, p + 1))}
                  disabled={currentPage >= (numPages || 1)}
                  className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-30 transition-colors"
                >
                  <FiChevronRight size={18} />
                </button>
              </div>
              <button
                onClick={handleDownload}
                className="p-1.5 hover:bg-white/10 rounded-lg text-brand-stone/70 hover:text-white transition-colors"
              >
                <FiDownload size={18} />
              </button>
              <button
                onClick={() => setReaderOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg text-brand-stone/70 hover:text-white transition-colors"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>

          {/* Reader Body */}
          <div className="flex-1 overflow-y-auto flex justify-center py-8 px-4">
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              loading={<div className="text-brand-stone/50 text-sm mt-20">Loading PDF…</div>}
              error={<div className="text-red-400 text-sm mt-20">Failed to load PDF.</div>}
            >
              <Page
                pageNumber={currentPage}
                width={Math.min(pdfWidth, 860)}
                className="rounded-lg overflow-hidden shadow-2xl"
              />
            </Document>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetails;
