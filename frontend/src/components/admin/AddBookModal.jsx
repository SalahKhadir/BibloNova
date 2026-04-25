import React from 'react';
import { FiX, FiPlus } from 'react-icons/fi';

const AddBookModal = ({
  isOpen,
  onClose,
  onSubmit,
  formData,
  handleInputChange,
  handleFileChange,
  uploading,
  isEditMode,
  onOpenAddAuthor,
  authorDropdownOpen,
  setAuthorDropdownOpen,
  authorSearchTerm,
  setAuthorSearchTerm,
  filteredAuthors,
  allAuthors,
  toggleAuthorSelection,
  categoryDropdownOpen,
  setCategoryDropdownOpen,
  categorySearchTerm,
  setCategorySearchTerm,
  availableCategories,
  allCategories,
  toggleCategorySelection,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => !uploading && onClose()}></div>
      <div className="relative bg-[#1a0505] border border-brand-deep-red/40 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-[#1a0505]/90 backdrop-blur border-b border-brand-deep-red/20 px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-xl font-bold text-white">{isEditMode ? 'Edit Book' : 'Add New Book'}</h2>
          <button 
            onClick={onClose}
            disabled={uploading}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-50"
          >
            <FiX className="w-5 h-5 text-brand-stone" />
          </button>
        </div>
        
        <form onSubmit={onSubmit} className="p-6 space-y-6">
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
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-brand-stone/80">Authors</label>
                <button
                  type="button"
                  onClick={onOpenAddAuthor}
                  className="flex items-center gap-1 text-xs text-[#660810] hover:text-white border border-[#660810]/40 hover:border-[#660810] hover:bg-[#660810]/20 px-2.5 py-1 rounded-lg transition-all"
                >
                  <FiPlus className="w-3 h-3" /> New Author
                </button>
              </div>
              <div className="relative">
                <div 
                  className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 min-h-[54px] text-white cursor-pointer flex justify-between items-center hover:border-brand-deep-red transition-colors"
                  onClick={() => setAuthorDropdownOpen(!authorDropdownOpen)}
                >
                  <div className="flex flex-wrap gap-2 flex-1">
                    {formData.authorIds.length > 0 ? (
                      formData.authorIds.map(id => {
                        const author = allAuthors.find(a => a.id === id) || {};
                        return (
                          <span key={id} className="px-2 py-1 bg-brand-deep-red/20 rounded text-xs">
                            {author.fullName ?? author.name ?? 'Unknown'}
                          </span>
                        );
                      })
                    ) : (
                      <span className="text-brand-stone/60">Select Authors...</span>
                      )}
                  </div>
                  <span className="text-brand-deep-red ml-2">▼</span>
                </div>

                {authorDropdownOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-[#1a0505] border border-brand-deep-red/50 rounded-xl shadow-xl flex flex-col max-h-64">
                    <div className="p-3 border-b border-brand-deep-red/30">
                      <input 
                        type="text" 
                        placeholder="Search authors..." 
                        value={authorSearchTerm}
                        onChange={(e) => setAuthorSearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-black border border-brand-deep-red/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-deep-red"
                      />
                    </div>
                    <div className="overflow-y-auto flex-1">
                      {filteredAuthors.length > 0 ? (
                        filteredAuthors.map(author => (
                          <label key={author.id} className="flex items-center px-4 py-3 hover:bg-white/5 cursor-pointer text-white">
                            <input 
                              type="checkbox" 
                              className="mr-3 w-4 h-4 accent-brand-deep-red bg-black border border-brand-deep-red/30 rounded"
                              checked={formData.authorIds.includes(author.id)}
                              onChange={() => toggleAuthorSelection(author.id)}
                            />
                            {author.fullName ?? author.name}
                          </label>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-brand-stone/60 text-sm text-center">No authors found</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-stone/80">Categories</label>
              <div className="relative">
                <div 
                  className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-3 min-h-[54px] text-white cursor-pointer flex justify-between items-center hover:border-brand-deep-red transition-colors"
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                >
                  <div className="flex flex-wrap gap-2 flex-1">
                    {formData.categoryIds.length > 0 ? (
                      formData.categoryIds.map(id => {
                        const category = allCategories.find(c => c.id === id) || { name: 'Unknown' };
                        return (
                          <span key={id} className="px-2 py-1 bg-brand-deep-red/20 rounded text-xs">
                            {category.name}
                          </span>
                        );
                      })
                    ) : (
                      <span className="text-brand-stone/60">Select Categories...</span>
                    )}
                  </div>
                  <span className="text-brand-deep-red ml-2">▼</span>
                </div>

                {categoryDropdownOpen && (
                  <div className="absolute z-10 w-full mt-2 bg-[#1a0505] border border-brand-deep-red/50 rounded-xl shadow-xl flex flex-col max-h-64">
                    <div className="p-3 border-b border-brand-deep-red/30">
                      <input
                        type="text"
                        placeholder="Search categories..."
                        value={categorySearchTerm}
                        onChange={(e) => setCategorySearchTerm(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full bg-black border border-brand-deep-red/30 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-deep-red"
                      />
                    </div>
                    <div className="overflow-y-auto flex-1">
                      {availableCategories.length > 0 ? (
                        availableCategories.map(category => (
                          <label key={category.id} className="flex items-center px-4 py-3 hover:bg-white/5 cursor-pointer text-white">
                            <input
                              type="checkbox"
                              className="mr-3 w-4 h-4 accent-brand-deep-red bg-black border border-brand-deep-red/30 rounded"
                              checked={formData.categoryIds.includes(category.id)}
                              onChange={() => toggleCategorySelection(category.id)}
                            />
                            {category.name}
                          </label>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-brand-stone/60 text-sm text-center">No categories found</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-stone/80">Cover Image {isEditMode && <span className="text-brand-stone/40">(leave empty to keep current)</span>}</label>
              <input 
                type="file" name="cover" accept="image/*" required={!isEditMode}
                onChange={handleFileChange}
                className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-2 text-sm text-brand-stone/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-deep-red file:text-white hover:file:bg-brand-deep-red/80 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-stone/80">PDF Document {isEditMode && <span className="text-brand-stone/40">(leave empty to keep current)</span>}</label>
              <input 
                type="file" name="pdf" accept="application/pdf" required={!isEditMode}
                onChange={handleFileChange}
                className="w-full bg-black/40 border border-brand-deep-red/30 rounded-xl px-4 py-2 text-sm text-brand-stone/80 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-deep-red file:text-white hover:file:bg-brand-deep-red/80 cursor-pointer"
              />
            </div>

          </div>

          <div className="pt-6 border-t border-brand-deep-red/20 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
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
              ) : isEditMode ? 'Update Book' : 'Save Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookModal;
