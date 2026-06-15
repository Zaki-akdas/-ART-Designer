import { useState, useEffect, useCallback } from 'react';

export function useRouter() {
  const getHash = () => window.location.hash.replace('#', '') || '/';
  const [route, setRoute] = useState(getHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((path: string) => {
    window.location.hash = path;
  }, []);

  return { route, navigate };
}
