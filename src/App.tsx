import { useState } from 'react';
import { BookOpen, Plus, User, Search, Grid, List } from 'lucide-react';
import { BookGrid } from './components/BookGrid';
import { CreateBookModal } from './components/CreateBookModal';
import { BookDetailModal } from './components/BookDetailModal';

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  progress: number; // 0-100
  totalPages: number;
  currentPage: number;
  genre: string;
  collaborators?: string[];
  isCollaborative?: boolean;
  description: string;
  status: 'reading' | 'completed' | 'want-to-read';
}

const mockBooks: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    cover: 'https://images.unsplash.com/photo-1758796629109-4f38e9374f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rJTIwY292ZXIlMjBmaWN0aW9ufGVufDF8fHx8MTc2NDU4MDczMXww&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 65,
    totalPages: 304,
    currentPage: 198,
    genre: 'Fiction',
    status: 'reading',
    description: 'A dazzling novel about all the choices that go into a life well lived.',
  },
  {
    id: '2',
    title: 'Our Collaborative Novel',
    author: 'Sarah & Team',
    cover: 'https://images.unsplash.com/photo-1692742593570-ca989f1febd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYm9vayUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NjQ2MzEyNzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 45,
    totalPages: 250,
    currentPage: 113,
    genre: 'Romance',
    collaborators: ['Sarah', 'Mike', 'Emma'],
    isCollaborative: true,
    status: 'reading',
    description: 'A romantic story being written collaboratively by our community.',
  },
  {
    id: '3',
    title: 'Design Patterns',
    author: 'Gang of Four',
    cover: 'https://images.unsplash.com/photo-1555631545-fa285f7f16a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBib29rJTIwZGVzaWdufGVufDF8fHx8MTc2NDU2NzUzN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 100,
    totalPages: 395,
    currentPage: 395,
    genre: 'Technology',
    status: 'completed',
    description: 'Elements of reusable object-oriented software.',
  },
  {
    id: '4',
    title: 'The Dragon Chronicles',
    author: 'Alex & Contributors',
    cover: 'https://images.unsplash.com/photo-1598153489500-0656613e5dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwYm9va3xlbnwxfHx8fDE3NjQ1NDU4OTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 30,
    totalPages: 450,
    currentPage: 135,
    genre: 'Fantasy',
    collaborators: ['Alex', 'Jordan', 'Taylor', 'Chris'],
    isCollaborative: true,
    status: 'reading',
    description: 'An epic fantasy adventure created by our writing community.',
  },
  {
    id: '5',
    title: 'Mystery at Thornwood',
    author: 'Detective Readers Club',
    cover: 'https://images.unsplash.com/photo-1574671992738-e1a462d1ec7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxteXN0ZXJ5JTIwbm92ZWx8ZW58MXx8fHwxNzY0NjM1NjA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 88,
    totalPages: 320,
    currentPage: 282,
    genre: 'Mystery',
    collaborators: ['Rachel', 'David', 'Nina'],
    isCollaborative: true,
    status: 'reading',
    description: 'A collaborative mystery where readers help solve the case.',
  },
  {
    id: '6',
    title: 'Hearts Entwined',
    author: 'Romance Writers',
    cover: 'https://images.unsplash.com/photo-1638277528398-e8aeb4a1dab1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbmNlJTIwYm9va3xlbnwxfHx8fDE3NjQ2MzU2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    progress: 0,
    totalPages: 280,
    currentPage: 0,
    genre: 'Romance',
    collaborators: ['Lucy', 'Mark'],
    isCollaborative: true,
    status: 'want-to-read',
    description: 'A sweet romance story being crafted by passionate writers.',
  },
];

export default function App() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'reading' | 'collaborative' | 'completed'>('all');

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.genre.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'reading') return matchesSearch && book.status === 'reading';
    if (activeTab === 'collaborative') return matchesSearch && book.isCollaborative;
    if (activeTab === 'completed') return matchesSearch && book.status === 'completed';
    
    return matchesSearch;
  });

  const handleUpdateProgress = (bookId: string, currentPage: number) => {
    setBooks(books.map(book => {
      if (book.id === bookId) {
        const progress = Math.round((currentPage / book.totalPages) * 100);
        const status = progress === 100 ? 'completed' : 'reading';
        return { ...book, currentPage, progress, status };
      }
      return book;
    }));
    
    // Update selected book if it's the one being updated
    if (selectedBook?.id === bookId) {
      const updatedBook = books.find(b => b.id === bookId);
      if (updatedBook) {
        const progress = Math.round((currentPage / updatedBook.totalPages) * 100);
        const status = progress === 100 ? 'completed' : 'reading';
        setSelectedBook({ ...updatedBook, currentPage, progress, status });
      }
    }
  };

  const handleCreateBook = (newBook: Omit<Book, 'id' | 'progress'>) => {
    const book: Book = {
      ...newBook,
      id: Date.now().toString(),
      progress: Math.round((newBook.currentPage / newBook.totalPages) * 100),
    };
    setBooks([book, ...books]);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              <h1 className="text-indigo-600">BookVerse</h1>
            </div>
            
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search books, authors, genres..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Book
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <User className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                activeTab === 'all'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              All Books
            </button>
            <button
              onClick={() => setActiveTab('reading')}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                activeTab === 'reading'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Currently Reading
            </button>
            <button
              onClick={() => setActiveTab('collaborative')}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                activeTab === 'collaborative'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Collaborative Books
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`pb-3 px-2 border-b-2 transition-colors ${
                activeTab === 'completed'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Completed
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BookGrid books={filteredBooks} onBookClick={setSelectedBook} />
      </main>

      {/* Modals */}
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onUpdateProgress={handleUpdateProgress}
        />
      )}

      {isCreateModalOpen && (
        <CreateBookModal
          onClose={() => setIsCreateModalOpen(false)}
          onCreate={handleCreateBook}
        />
      )}
    </div>
  );
}
