import { createContext, useContext } from 'react';
import useLocalStorage from '../../hooks/useLocalStorage';
const ListContext = createContext(null);
export function ListProvider({ children }) {
  const [list, setList] = useLocalStorage('flixora_list', []);
  function toggle(movie) {
    setList((currentList) => {
      const alreadySaved = currentList.some(
        (item) => String(item.id) === String(movie.id)
      );
      return alreadySaved
        ? currentList.filter((item) => String(item.id) !== String(movie.id))
        : [...currentList, movie];
    });
  }

  function has(id) {
    return list.some((item) => String(item.id) === String(id));
  }

  return (
    <ListContext.Provider value={{ list, toggle, has }}>
      {children}
    </ListContext.Provider>
  );
}

export function useList() {
  const value = useContext(ListContext);
  if (!value) throw new Error('useList must be used inside ListProvider.');
  return value;
}
