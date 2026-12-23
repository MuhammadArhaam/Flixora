import { useEffect, useState } from 'react';
import { getTrendingMovies } from '../../api/movies.api.js';

export default function useLanding() {
  const [movies, setMovies] = useState([]);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    getTrendingMovies()
      .then(({ movies: results, fallback }) => {
        setMovies(results);
        setUsingFallback(fallback);
      })
      .catch(() => setMovies([]));
  }, []);

  return { movies, usingFallback };
}
