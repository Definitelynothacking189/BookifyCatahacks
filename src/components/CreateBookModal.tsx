import { useState } from 'react';
import { X, Upload, Users } from 'lucide-react';
import { Book } from '../App';

interface CreateBookModalProps {
  onClose: () => void;
  onCreate: (book: Omit<Book, 'id' | 'progress'>) => void;
}

export function CreateBookModal({ onClose, onCreate }: CreateBookModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    cover: '',
    totalPages: 0,
    currentPage: 0,
    genre: '',
    description: '',
    isCollaborative: false,
    collaborators: [] as string[],
    status: 'want-to-read' as 'reading' | 'completed' | 'want-to-read',
  });

  const [collaboratorInput, setCollaboratorInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      ...formData,
      collaborators: formData.isCollaborative ? formData.collaborators : undefined,
    });
  };

  const addCollaborator = () => {
    if (collaboratorInput.trim() && !formData.collaborators.includes(collaboratorInput.trim())) {
      setFormData({
        ...formData,
        collaborators: [...formData.collaborators, collaboratorInput.trim()],
      });
      setCollaboratorInput('');
    }
  };

  const removeCollaborator = (name: string) => {
    setFormData({
      ...formData,
      collaborators: formData.collaborators.filter((c) => c !== name),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
          <h2 className="text-gray-900">Add New Book</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Book Type */}
          <div>
            <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-pointer hover:border-purple-500 transition-colors">
              <input
                type="checkbox"
                checked={formData.isCollaborative}
                onChange={(e) => setFormData({ ...formData, isCollaborative: e.target.checked })}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-900">Make this a collaborative book</span>
                </div>
                <p className="text-sm text-gray-600">
                  Allow multiple people to contribute to writing this book
                </p>
              </div>
            </label>
          </div>

          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Book Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter book title"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Author *</label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter author name"
              />
            </div>
          </div>

          {/* Cover URL */}
          <div>
            <label className="block text-gray-700 mb-2">Cover Image URL *</label>
            <div className="relative">
              <input
                type="url"
                required
                value={formData.cover}
                onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="https://example.com/cover.jpg"
              />
              <Upload className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Pages & Genre */}
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Total Pages *</label>
              <input
                type="number"
                required
                min="1"
                value={formData.totalPages || ''}
                onChange={(e) => setFormData({ ...formData, totalPages: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="300"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Current Page</label>
              <input
                type="number"
                min="0"
                value={formData.currentPage || ''}
                onChange={(e) => setFormData({ ...formData, currentPage: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Genre *</label>
              <input
                type="text"
                required
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Fiction"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-gray-700 mb-2">Reading Status</label>
            <div className="flex gap-3">
              <label className="flex-1">
                <input
                  type="radio"
                  name="status"
                  value="want-to-read"
                  checked={formData.status === 'want-to-read'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="peer sr-only"
                />
                <div className="p-3 text-center border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-600 transition-colors">
                  Want to Read
                </div>
              </label>
              <label className="flex-1">
                <input
                  type="radio"
                  name="status"
                  value="reading"
                  checked={formData.status === 'reading'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="peer sr-only"
                />
                <div className="p-3 text-center border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-600 transition-colors">
                  Reading
                </div>
              </label>
              <label className="flex-1">
                <input
                  type="radio"
                  name="status"
                  value="completed"
                  checked={formData.status === 'completed'}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="peer sr-only"
                />
                <div className="p-3 text-center border-2 border-gray-200 rounded-lg cursor-pointer peer-checked:border-indigo-600 peer-checked:bg-indigo-50 peer-checked:text-indigo-600 transition-colors">
                  Completed
                </div>
              </label>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 mb-2">Description *</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Write a brief description of the book..."
            />
          </div>

          {/* Collaborators (if collaborative) */}
          {formData.isCollaborative && (
            <div className="bg-purple-50 rounded-xl p-4">
              <label className="block text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                Collaborators
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={collaboratorInput}
                  onChange={(e) => setCollaboratorInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCollaborator())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Add collaborator name"
                />
                <button
                  type="button"
                  onClick={addCollaborator}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.collaborators.map((name) => (
                  <div
                    key={name}
                    className="flex items-center gap-2 px-3 py-1 bg-white rounded-full"
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs">
                      {name[0]}
                    </div>
                    <span className="text-gray-700">{name}</span>
                    <button
                      type="button"
                      onClick={() => removeCollaborator(name)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Add Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
