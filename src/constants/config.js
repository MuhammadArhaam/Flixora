export const APP_NAME = 'Flixora';
export const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';
export const TMDB_API_KEY = import.meta.env.VITE_TMDB_KEY || '';
export const FALLBACK_MOVIES_URL = '/data/movies.json';
export const STORAGE_KEYS = {
  users: 'flixora_users',
  session: 'flixora_session',
  profile: 'flixora_profile',
  list: 'flixora_list',
  settings: 'flixora_settings'
};
