import { useState } from 'react';

export default function StarshipSearch({ onSearch, onReset, resultCount, prevSearchTerm }) {
  const [searchInput, setSearchInput] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const trimmed = searchInput.trim();
    if (!trimmed) return;

    onSearch(trimmed);
    setSearchInput('');
  }

  return (
    <div className="starship-search-container">
      <div className="search-metadata">
        <p>Results: {resultCount}</p>
        <p>
          {prevSearchTerm
            ? `Last search: "${prevSearchTerm}"`
            : 'Search for a starship by name.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="starship-search-form">
        <input
          type="text"
          placeholder="Search starships by name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {prevSearchTerm && (
        <button onClick={onReset} className="reset-button">
          Show all starships
        </button>
      )}
    </div>
  );
}