import { useState } from 'react';

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  function updateValue(nextValue) {
    setValue((currentValue) => {
      const resolvedValue = typeof nextValue === 'function'
        ? nextValue(currentValue)
        : nextValue;

      try {
        localStorage.setItem(key, JSON.stringify(resolvedValue));
      } catch {
        // The state still works when browser storage is unavailable.
      }

      return resolvedValue;
    });
  }

  return [value, updateValue];
}
