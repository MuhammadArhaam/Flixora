import { useEffect, useState } from 'react';
import { getMovieDetails } from '../../api/details.api.js';
import useMovieCatalog from '../../hooks/useMovieCatalog.js';

export default function useMovieDetail(id) {
  const catalog = useMovieCatalog();
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    let active = true;
    getMovieDetails(id).then((result) => {
      if (active) setDetail(result);
    });
    return () => { active = false; };
  }, [id]);

  const movie = detail?.movie || catalog.movies.find((item) => String(item.id) === id);
  const similarMovies = detail?.similar?.length
    ? detail.similar
    : catalog.movies.filter((item) => String(item.id) !== id);

  return { ...catalog, detail, movie, similarMovies };
}
