import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function GenreFilter({ value, onChange }) {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    async function loadGenres() {
      try {
        const res = await fetch(`${API_URL}/genres`);
        if (res.ok) {
          const data = await res.json();
          setGenres(Array.isArray(data) ? data : []);
        }
      } catch {
        // silently fail – filter just won't show options
      }
    }
    loadGenres();
  }, []);

  return (
    <div className="genre-filter">
      <label htmlFor="genre-select">Genre</label>
      <select
        id="genre-select"
        value={value || ''}
        onChange={(e) => onChange(e.target.value || null)}
      >
        <option value="">All genres</option>
        {genres.map((g) => (
          <option key={g.id} value={g.id}>
            {g.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default GenreFilter;
