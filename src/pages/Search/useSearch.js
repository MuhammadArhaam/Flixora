import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useDebounce from '../../hooks/useDebounce.js';
import { searchMovies } from '../../api/search.api.js';

export default function useSearch() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    let active = true;
    setParams(debouncedQuery ? { q: debouncedQuery } : {});

    if (!debouncedQuery.trim()) {
      setResults([]);
      setLoading(false);
      return () => { active = false; };
    }

    setLoading(true);
    searchMovies(debouncedQuery)
      .then((movies) => {
        if (active) setResults(movies);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [debouncedQuery, setParams]);

  return { query, setQuery, results, loading };
}
