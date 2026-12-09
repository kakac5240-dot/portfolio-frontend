import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// À chaque changement de page : va à la section demandée (#apropos…) ou remonte en haut
export default function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.key]);

  return null;
}
