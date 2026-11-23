import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchBook() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_URL}/books/${id}`);
        if (!res.ok) {
          throw new Error(
            res.status === 404 ? 'Book not found' : `Failed to load book (${res.status})`,
          );
        }
        const data = await res.json();
        if (!cancelled) {
          setBook(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBook();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="state-message">
        <div className="spinner" />
        <p>Loading book...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message state-error">
        <p>⚠️ {error}</p>
        <Link to="/" className="back-link">
          ← Back to catalog
        </Link>
      </div>
    );
  }

  if (!book) return null;

  return (
    <div className="book-detail">
      <Link to="/" className="back-link">
        ← Back to catalog
      </Link>

      <div className="book-detail-content">
        <div className="book-detail-cover">
          {book.coverImage ? (
            <img src={book.coverImage} alt={book.title} />
          ) : (
            <div className="book-detail-placeholder">📖</div>
          )}
        </div>

        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <p className="author">by {book.author}</p>

          {book.genre && (
            <span className="genre-badge">{book.genre.name}</span>
          )}

          {book.description && (
            <p className="description">{book.description}</p>
          )}

          <dl className="meta">
            <div>
              <dt>ISBN</dt>
              <dd>{book.isbn}</dd>
            </div>
            <div>
              <dt>Available</dt>
              <dd>
                {book.availableCopies} of {book.totalCopies} copies
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;
