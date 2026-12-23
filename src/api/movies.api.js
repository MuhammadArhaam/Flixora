import { tmdbRequest } from './client.js';
import { getFallbackMovies } from './fallback.api.js';

// Promise style used by the landing preview row.
export function getTrendingMovies() {
  return tmdbRequest('/trending/movie/week')
    .then((data) => ({ movies: data.results || [], fallback: false }))
    .catch(() => getFallbackMovies().then((movies) => ({ movies, fallback: true })));
}

// async/await style used by browse and movie detail screens.
export async function getMovies() {
  try {
    const data = await tmdbRequest('/trending/movie/week');
    return { movies: data.results || [], fallback: false };
  } catch {
    return { movies: await getFallbackMovies(), fallback: true };
  }
}

export const getTopRatedMovies = () => tmdbRequest('/movie/top_rated');
export const getMoviesByGenre = (genreId) => tmdbRequest('/discover/movie', { with_genres: genreId });
