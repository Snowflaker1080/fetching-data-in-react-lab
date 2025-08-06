import StarshipCard from '../StarshipCard/StarshipCard';

export default function StarshipList({ starships }) {
  if (!starships) {
    return <p>Loading...</p>;
  }

  if (starships.length === 0) {
    return <p>No starships found.</p>;
  }
  return (
    <div className="starship-list">
      {starships.map((ship) => (
        <StarshipCard key={ship.name} starship={ship} />
      ))}
    </div>
  );
}