import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Smoothly scrolls to a homepage section by its id.
// From any other page, it goes back to the homepage first (ScrollManager finishes the scroll).
export function useScrollToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (id) => {
      if (pathname !== '/') {
        navigate(`/#${id}`);
        return;
      }

      const section = document.getElementById(id);
      if (!section) return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [navigate, pathname]
  );
}
