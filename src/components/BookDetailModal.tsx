import { useState } from 'react';
import { X, Users, BookOpen, Edit3, MessageSquare, Share2 } from 'lucide-react';
import { Book } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookDetailModalProps {
  book: Book;
  onClose: () => void;
  onUpdateProgress: (bookId: string, currentPage: number) => void;
}

export function BookDetailModal({ book, onClose, onUpdateProgress }: BookDetailModalProps) {
  const [currentPage, setCurrentPage] = useState(book.currentPage);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveProgress = () => {
    onUpdateProgress(book.id, currentPage);
    setIsEditing(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-gray-900">Book Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Book Cover */}
            <div>
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right: Book Info */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-gray-900 mb-2">{book.title}</h1>
                  <p className="text-gray-600 mb-2">by {book.author}</p>
                  <div className="flex gap-2">
                    <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                      {book.genre}
                    </span>
                    {book.isCollaborative && (
                      <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Collaborative
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">{book.description}</p>

              {/* Reading Progress */}
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-900">Reading Progress</h3>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <Edit3 className="w-5 h-5 text-indigo-600" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">Pages completed</span>
                    <span className="text-indigo-600">{book.progress}%</span>
                  </div>
                  <div className="w-full bg-white rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${book.progress}%` }}
                    />
                  </div>
                </div>

                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Current Page</label>
                      <input
                        type="number"
                        min="0"
                        max={book.totalPages}
                        value={currentPage}
                        onChange={(e) => setCurrentPage(parseInt(e.target.value) || 0)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <button
                      onClick={handleSaveProgress}
                      className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      Save Progress
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-700">
                    {book.currentPage} of {book.totalPages} pages
                  </p>
                )}
              </div>

              {/* Collaborators */}
              {book.isCollaborative && book.collaborators && (
                <div className="bg-purple-50 rounded-2xl p-6 mb-6">
                  <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    Collaborators ({book.collaborators.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {book.collaborators.map((collaborator, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-2 bg-white rounded-full"
                      >
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white">
                          {collaborator[0]}
                        </div>
                        <span className="text-gray-700">{collaborator}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 px-4 py-2 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-600 hover:text-white transition-colors flex items-center justify-center gap-2">
                    <Edit3 className="w-5 h-5" />
                    Contribute to this book
                  </button>
                </div>
              )}

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <MessageSquare className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Discuss</span>
                </button>
                <button className="px-4 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
