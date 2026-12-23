import { useEffect, useState } from 'react';
import { getMovies } from '../api/movies.api.js';

export default function useMovieCatalog() {
  const [state, setState] = useState({
    movies: [],
    loading: true,
    error: '',
    fallback: false
  });

  useEffect(() => {
    let active = true;

    getMovies()
      .then((result) => {
        if (!active) return;
        setState({
          movies: result.movies,
          loading: false,
          error: '',
          fallback: result.fallback
        });
      })
      .catch((error) => {
        if (!active) return;
        setState({
          movies: [],
          loading: false,
          error: error.message,
          fallback: false
        });
      });

    return () => { active = false; };
  }, []);

  return state;
}
