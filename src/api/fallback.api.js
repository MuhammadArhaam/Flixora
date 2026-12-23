export async function getFallbackMovies() {
  const response = await fetch('/data/movies.json');
  if (!response.ok) throw new Error('Could not load sample movies.');
  const data = await response.json();
  return data.results || [];
}
