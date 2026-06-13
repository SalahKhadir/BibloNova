import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import {
  FiX, FiDownload, FiChevronLeft, FiChevronRight,
  FiMaximize, FiMinimize, FiBookOpen,
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import api from '../../utils/api';

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

const BookReader = ({ bookId, pdfUrl, title, onClose, onDownload, initialPage = 1 }) => {
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageInput, setPageInput] = useState(String(initialPage));
  const [pdfWidth, setPdfWidth] = useState(860);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const containerRef = useRef(null);
  const bodyRef = useRef(null);
  const latestPageRef = useRef(initialPage);

  // Toast feedback on resume
  useEffect(() => {
    if (initialPage > 1) {
      toast(`Reprise de la lecture à la page ${initialPage}...`, {
        icon: '📖',
        style: {
          background: '#1a0a0a',
          color: '#fff',
          border: '1px solid rgba(128,0,32,0.4)',
        },
      });
    }
  }, [initialPage]);

  // Sync ref for unmount closure
  useEffect(() => {
    latestPageRef.current = currentPage;
  }, [currentPage]);

  // Debounced synchronization pipeline (2.5s)
  useEffect(() => {
    if (!bookId) return;

    const timeoutId = setTimeout(() => {
      api.post('/users/reading-history', {
        bookId,
        lastReadPage: currentPage,
        status: 'READING'
      }).catch(err => console.error('Failed to sync reading progress:', err));
    }, 2500);

    return () => clearTimeout(timeoutId);
  }, [currentPage, bookId]);

  // Emergency sync on component unmount
  useEffect(() => {
    return () => {
      if (bookId && latestPageRef.current) {
        api.post('/users/reading-history', {
          bookId,
          lastReadPage: latestPageRef.current,
          status: 'READING'
        }).catch(err => console.error('Emergency sync failed:', err));
      }
    };
  }, [bookId]);

  // Responsive PDF width
  const pdfBodyRef = useCallback(node => {
    if (!node) return;
    bodyRef.current = node;
    const observer = new ResizeObserver(entries => {
      const w = entries[0].contentRect.width;
      setPdfWidth(Math.min(w - 32, 900));
    });
    observer.observe(node);
  }, []);

  // Sync page input with current page
  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setCurrentPage(p => Math.min(numPages || p, p + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setCurrentPage(p => Math.max(1, p - 1));
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [numPages, onClose]);

  // Native fullscreen API
  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const goTo = (page) => {
    const p = Math.max(1, Math.min(numPages || 1, page));
    setCurrentPage(p);
  };

  const handlePageInputSubmit = (e) => {
    e.preventDefault();
    const n = parseInt(pageInput, 10);
    if (!isNaN(n)) goTo(n);
  };

  const progress = numPages ? Math.round((currentPage / numPages) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[#080000] flex flex-col"
    >
      {/* ── Topbar ── */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#120202]/95 backdrop-blur-md border-b border-white/8 flex-shrink-0 gap-4">

        {/* Left: title */}
        <div className="flex items-center gap-3 min-w-0">
          <FiBookOpen size={16} className="text-[#660810] flex-shrink-0" />
          <span className="text-white font-semibold text-sm truncate max-w-[200px] sm:max-w-xs">
            {title}
          </span>
        </div>

        {/* Centre: page navigation */}
        <div className="flex items-center gap-1 text-brand-stone/70 text-sm">
          <button
            onClick={() => goTo(1)}
            disabled={currentPage <= 1}
            title="First page"
            className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-25 transition-colors text-xs font-mono"
          >
            «
          </button>
          <button
            onClick={() => goTo(currentPage - 1)}
            disabled={currentPage <= 1}
            title="Previous (←)"
            className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-25 transition-colors"
          >
            <FiChevronLeft size={17} />
          </button>

          <form onSubmit={handlePageInputSubmit} className="flex items-center gap-1.5">
            <input
              value={pageInput}
              onChange={e => setPageInput(e.target.value)}
              className="w-10 text-center bg-white/8 border border-white/15 rounded-lg py-1 text-xs text-white focus:outline-none focus:border-[#660810] focus:ring-1 focus:ring-[#660810]"
            />
            <span className="text-brand-stone/40 text-xs">/ {numPages ?? '…'}</span>
          </form>

          <button
            onClick={() => goTo(currentPage + 1)}
            disabled={currentPage >= (numPages || 1)}
            title="Next (→)"
            className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-25 transition-colors"
          >
            <FiChevronRight size={17} />
          </button>
          <button
            onClick={() => goTo(numPages || 1)}
            disabled={currentPage >= (numPages || 1)}
            title="Last page"
            className="p-1.5 hover:bg-white/10 rounded-lg disabled:opacity-25 transition-colors text-xs font-mono"
          >
            »
          </button>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="p-1.5 hover:bg-white/10 rounded-lg text-brand-stone/60 hover:text-white transition-colors"
          >
            {isFullscreen ? <FiMinimize size={16} /> : <FiMaximize size={16} />}
          </button>
          <button
            onClick={onDownload}
            title="Download PDF"
            className="p-1.5 hover:bg-white/10 rounded-lg text-brand-stone/60 hover:text-white transition-colors"
          >
            <FiDownload size={16} />
          </button>
          <button
            onClick={onClose}
            title="Close (Esc)"
            className="p-1.5 hover:bg-white/10 rounded-lg text-brand-stone/60 hover:text-white transition-colors"
          >
            <FiX size={17} />
          </button>
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div className="h-0.5 bg-white/5 flex-shrink-0">
        <div
          className="h-full bg-[#660810] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ── PDF body ── */}
      <div
        ref={pdfBodyRef}
        className="flex-1 overflow-y-auto flex justify-center py-8 px-4 bg-[#0a0000]"
      >
        {loadError ? (
          <div className="flex flex-col items-center justify-center gap-4 text-center mt-20">
            <p className="text-red-400 text-sm">Failed to load PDF.</p>
            <p className="text-brand-stone/40 text-xs">Make sure the backend is serving <code>/uploads</code> correctly.</p>
          </div>
        ) : (
          <Document
            file={pdfUrl}
            onLoadSuccess={({ numPages }) => setNumPages(numPages)}
            onLoadError={() => setLoadError(true)}
            loading={
              <div className="flex flex-col items-center gap-3 mt-20">
                <div className="w-8 h-8 border-2 border-[#660810] border-t-transparent rounded-full animate-spin" />
                <p className="text-brand-stone/40 text-sm">Loading PDF…</p>
              </div>
            }
          >
            <Page
              pageNumber={currentPage}
              width={pdfWidth}
              className="rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        )}
      </div>

      {/* ── Bottom nav bar ── */}
      <div className="flex items-center justify-between px-6 py-3 bg-[#120202]/95 backdrop-blur-md border-t border-white/8 flex-shrink-0">
        <button
          onClick={() => goTo(currentPage - 1)}
          disabled={currentPage <= 1}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-brand-stone/60 hover:text-white hover:bg-white/8 disabled:opacity-25 transition-all"
        >
          <FiChevronLeft size={16} /> Previous
        </button>

        {/* Page dots — show up to 7 */}
        {numPages && numPages <= 20 && (
          <div className="hidden sm:flex items-center gap-1">
            {Array.from({ length: numPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => goTo(p)}
                className={`w-2 h-2 rounded-full transition-all ${
                  p === currentPage
                    ? 'bg-[#660810] scale-125'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        )}
        {numPages && numPages > 20 && (
          <span className="text-xs text-brand-stone/40">{progress}% read</span>
        )}

        <button
          onClick={() => goTo(currentPage + 1)}
          disabled={currentPage >= (numPages || 1)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-brand-stone/60 hover:text-white hover:bg-white/8 disabled:opacity-25 transition-all"
        >
          Next <FiChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default BookReader;
