import { tmdbRequest } from './client.js';
import { getFallbackMovies } from './fallback.api.js';

export async function searchMovies(query) {
  if (!query.trim()) return [];
  try {
    const data = await tmdbRequest('/search/movie', { query });
    return data.results || [];
  } catch {
    const movies = await getFallbackMovies();
    return movies.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}
