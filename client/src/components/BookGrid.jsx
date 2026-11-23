import { useState, useEffect } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchBooks() {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (genreId) params.set('genreId', genreId);
        if (search) params.set('search', search);
        params.set('limit', '50');

        const res = await fetch(`${API_URL}/books?${params.toString()}`);
        if (!res.ok) {
          throw new Error(`Failed to load books (${res.status})`);
        }

        const json = await res.json();
        // Backend returns { data: [...], meta: {...} }
        const list = Array.isArray(json) ? json : json.data || [];

        if (!cancelled) {
          setBooks(list);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      cancelled = true;
    };
  }, [genreId, search]);

  if (loading) {
    return (
      <div className="state-message">
        <div className="spinner" />
        <p>Loading books...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message state-error">
        <p>⚠️ {error}</p>
        <p className="hint">Make sure the NestJS API is running on {API_URL}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-message state-empty">
        <p>No books found.</p>
        <p className="hint">Try a different search or genre.</p>
      </div>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
