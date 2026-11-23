import { useState, useEffect } from 'react';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  useEffect(() => {
    // Debounce: wait 400ms after the user stops typing
    const timer = setTimeout(() => {
      onSearch(value);
    }, 400);

    // Cleanup: cancel the previous timer if the user types again
    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Search books"
      />
    </div>
  );
}

export default SearchBar;
