import { tmdbRequest } from './client.js';
import { getFallbackMovies } from './fallback.api.js';

export async function getMovieDetails(id) {
  try {
    const [movie, credits, videos, similar] = await Promise.all([
      tmdbRequest(`/movie/${id}`),
      tmdbRequest(`/movie/${id}/credits`),
      tmdbRequest(`/movie/${id}/videos`),
      tmdbRequest(`/movie/${id}/similar`)
    ]);
    const trailer = (videos.results || []).find(
      (item) => item.site === 'YouTube' && item.type === 'Trailer'
    );
    return {
      movie,
      cast: credits.cast || [],
      trailer,
      similar: similar.results || [],
      fallback: false
    };
  } catch {
    const movie = (await getFallbackMovies()).find((item) => String(item.id) === String(id));
    return {
      movie,
      cast: [],
      trailer: null,
      similar: [],
      fallback: true
    };
  }
}
