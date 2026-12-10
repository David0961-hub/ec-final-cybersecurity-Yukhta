import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Прокрутка к началу страницы при смене маршрута — SPA не должна сохранять старый скролл. */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
