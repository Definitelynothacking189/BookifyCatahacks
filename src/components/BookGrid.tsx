import Masonry from 'react-responsive-masonry';
import { BookCard } from './BookCard';
import { Book } from '../App';

interface BookGridProps {
  books: Book[];
  onBookClick: (book: Book) => void;
}

export function BookGrid({ books, onBookClick }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">No books found. Try adjusting your filters or add a new book!</p>
      </div>
    );
  }

  return (
    <Masonry columnsCount={4} gutter="20px">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onClick={() => onBookClick(book)} />
      ))}
    </Masonry>
  );
}
