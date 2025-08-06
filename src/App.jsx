import { useState, useEffect } from 'react';
import StarshipSearch from './components/StarshipSearch/StarshipSearch';
import StarshipList from './components/StarshipList/StarshipList';
import { index } from './services/starshipService';

export default function App() {
  const [starshipsData, setStarshipsData] = useState(null);
  const [displayedStarships, setDisplayedStarships] = useState(null);
  const [prevSearchTerm, setPrevSearchTerm] = useState('');

  useEffect(() => {
    async function fetchStarships() {
      try {
        const data = await index();
        setStarshipsData(data);
        setDisplayedStarships(data);
      } catch (err) {
        console.error('Failed to load starships:', err);
        setStarshipsData([]);
        setDisplayedStarships([]);
      }
    }

    fetchStarships();
  }, []);

    function handleSearch(query) {
      if (!query || !starshipsData) return;

    const filtered = starshipsData.filter((ship) =>
      ship.name.toLowerCase().includes(query.toLowerCase())
    );

    setDisplayedStarships(filtered);
    setPrevSearchTerm(query);
  }

  return (
    <main>
      <StarshipSearch
        onSearch={handleSearch}
        resultCount={displayedStarships ? displayedStarships.length : 0}
        prevSearchTerm={prevSearchTerm}
      />
      <StarshipList starships={displayedStarships} />
    </main>
  );
}