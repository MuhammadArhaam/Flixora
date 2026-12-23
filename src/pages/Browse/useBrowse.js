import { useMemo, useState } from 'react';
import useMovieCatalog from '../../hooks/useMovieCatalog.js';

export default function useBrowse() {
  const catalog = useMovieCatalog();
  const [genre, setGenre] = useState('All');
  const genres = useMemo(
    () => ['All', ...new Set(catalog.movies.flatMap((movie) => (movie.genres || []).map((item) => item.name)))],
    [catalog.movies]
  );
  const filteredMovies = genre === 'All'
    ? catalog.movies
    : catalog.movies.filter((movie) => (movie.genres || []).some((item) => item.name === genre));
  const rows = [
    ['Trending', catalog.movies],
    ['Top Rated', [...catalog.movies].sort((first, second) => second.vote_average - first.vote_average)],
    ...['Action', 'Comedy', 'Horror'].map((name) => [
      name,
      catalog.movies.filter((movie) =>
        (movie.genres || []).some((item) => item.name === name) ||
        (movie.genre_ids || []).includes({ Action: 28, Comedy: 35, Horror: 27 }[name])
      )
    ])
  ];

  return { ...catalog, genre, setGenre, genres, filteredMovies, rows };
}
