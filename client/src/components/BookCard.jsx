import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <div className="book-card-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="book-card-placeholder">📖</div>
        )}
      </div>
      <div className="book-card-body">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">{book.author}</p>
        {book.genre && (
          <span className="book-card-genre">{book.genre.name}</span>
        )}
        <p className="book-card-copies">
          {book.availableCopies} of {book.totalCopies} available
        </p>
      </div>
    </Link>
  );
}

export default BookCard;
