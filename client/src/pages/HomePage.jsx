import { useState, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookGrid from '../components/BookGrid';

function HomePage() {
  // Shared filter state owned by the page
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState(null);

  // Stable callback so SearchBar's useEffect doesn't re-run unnecessarily
  const handleSearch = useCallback((term) => {
    setSearch(term);
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Library Catalog</h1>
        <p>Browse and search books in the community library</p>
      </section>

      <section className="filters">
        <SearchBar onSearch={handleSearch} />
        <GenreFilter value={genreId} onChange={setGenreId} />
      </section>

      <section className="catalog">
        <BookGrid genreId={genreId} search={search} />
      </section>
    </div>
  );
}

export default HomePage;
