import { useEffect, useState } from 'react';

export default function useFetch(fetcher, dependencies = []) {
  const [state, setState] = useState({ data: null, loading: true, error: '' });

  useEffect(() => {
    let active = true;
    setState({ data: null, loading: true, error: '' });

    Promise.resolve()
      .then(fetcher)
      .then((data) => {
        if (active) setState({ data, loading: false, error: '' });
      })
      .catch((error) => {
        if (active) {
          setState({
            data: null,
            loading: false,
            error: error.message || 'Something went wrong.'
          });
        }
      });

    return () => { active = false; };
    // Callers provide the dependencies that should re-run this request.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return state;
}
