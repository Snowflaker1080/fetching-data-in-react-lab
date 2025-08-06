const base_url= 'https://swapi.dev/api/starships/';

export async function index() {
  try {
    const res = await fetch(base_url);
    if (!res.ok) {
      throw new Error('Failed to fetch starships.');
    }
    const data = await res.json();
    return data.results;
  } catch (err) {
    console.error('Error fetching starships:', err.message);
    throw err;
  }
}    

export async function search(query) {
  try {
    const res = await fetch(`${base_url}?search=${query}`);
    if (!res.ok) {
      throw new Error('Failed to search starships.');
    }
    const data = await res.json();
    return data.results;
  } catch (err) {
    console.error('Error searching starships:', err.message);
    throw err;
  }
}
