import { useList } from '../../context/ListContext';

export default function useMovieCard(movie) {
  const { has, toggle } = useList();

  return {
    isSaved: has(movie.id),
    toggleSaved: () => toggle(movie)
  };
}
