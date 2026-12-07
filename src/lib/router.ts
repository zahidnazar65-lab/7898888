import { useEffect, useState } from 'react';

function currentPath(): string {
  return window.location.pathname || '/';
}

function migrateLegacyHashRoute() {
  const hash = window.location.hash;
  if (hash.startsWith('#/')) {
    window.history.replaceState({}, '', hash.slice(1));
  }
}

export function useRouter() {
  const [path, setPath] = useState(() => {
    migrateLegacyHashRoute();
    return currentPath();
  });

  useEffect(() => {
    const onChange = () => {
      setPath(currentPath());
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onChange);
    return () => window.removeEventListener('popstate', onChange);
  }, []);

  return path;
}

export function navigate(path: string) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
