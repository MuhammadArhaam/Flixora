const BASE_URL = 'https://api.themoviedb.org/3';
export const hasTmdbKey = Boolean(import.meta.env.VITE_TMDB_KEY);

export async function tmdbRequest(path, params = {}) {
  if (!hasTmdbKey) throw new Error('TMDB key is not configured.');
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', import.meta.env.VITE_TMDB_KEY);
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Movie service returned ${response.status}.`);
  return response.json();
}
