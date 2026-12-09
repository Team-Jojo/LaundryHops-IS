import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useLayoutEffect(() => {
    if (previousPath.current !== location.pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      previousPath.current = location.pathname;
    }
  }, [location.pathname]);

  useEffect(() => {
    const title = location.pathname.startsWith('/admin')
      ? 'LaundryHops Admin'
      : location.pathname === '/login'
        ? 'LaundryHops Login'
        : location.pathname === '/register'
          ? 'Create Account'
          : 'LaundryHops';
    document.title = title;
  }, [location.pathname]);

  return (
    <div className="page-transition" key={location.pathname + location.search}>
      {children}
    </div>
  );
}
