import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  // useLayoutEffect fires synchronously before paint
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  // Also fire after paint as a safety net for lazy-loaded content
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      const raf = requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
