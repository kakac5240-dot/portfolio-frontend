import { useEffect, useState } from 'react';

// Retourne l'id de la section visible à l'écran (pour souligner le lien actif du menu)
// `trigger` : relance l'observation quand on change de page
export default function useActiveSection(ids, trigger) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids, trigger]);

  return active;
}
