import { Users, BookOpen, Check } from 'lucide-react';
import { Book } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BookCardProps {
  book: Book;
  onClick: () => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      {/* Book Cover */}
      <div className="relative overflow-hidden">
        <ImageWithFallback
          src={book.cover}
          alt={book.title}
          className="w-full h-auto object-cover"
        />
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <BookOpen className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Collaborative Badge */}
        {book.isCollaborative && (
          <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
            <Users className="w-4 h-4" />
            <span className="text-sm">Collab</span>
          </div>
        )}

        {/* Completed Badge */}
        {book.status === 'completed' && (
          <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
            <Check className="w-4 h-4" />
            <span className="text-sm">Done</span>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="p-4">
        <h3 className="text-gray-900 mb-1 line-clamp-2">{book.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{book.author}</p>

        {/* Genre Tag */}
        <div className="mb-3">
          <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
            {book.genre}
          </span>
        </div>

        {/* Progress Bar */}
        {book.status !== 'want-to-read' && (
          <div className="mb-2">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-gray-600">Progress</span>
              <span className="text-xs text-indigo-600">{book.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${book.progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {book.currentPage} / {book.totalPages} pages
            </p>
          </div>
        )}

        {/* Collaborators */}
        {book.isCollaborative && book.collaborators && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-400" />
              <div className="flex -space-x-2">
                {book.collaborators.slice(0, 3).map((collaborator, index) => (
                  <div
                    key={index}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-xs border-2 border-white"
                    title={collaborator}
                  >
                    {collaborator[0]}
                  </div>
                ))}
                {book.collaborators.length > 3 && (
                  <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-gray-700 text-xs border-2 border-white">
                    +{book.collaborators.length - 3}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
