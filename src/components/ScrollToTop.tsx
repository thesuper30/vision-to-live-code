import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathname = useRef(pathname);

  // Always scroll to top when pathname changes — ignore hash completely on new page loads
  useLayoutEffect(() => {
    if (pathname !== prevPathname.current) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      prevPathname.current = pathname;

      // Override browser's native hash-scroll with a micro-delay
      if (hash) {
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        });
      }
    }
  }, [pathname, hash]);

  // Safety net: after paint, force top again for lazy-loaded content
  useEffect(() => {
    if (pathname !== prevPathname.current) return; // already handled above
    const raf = requestAnimationFrame(() => {
      if (window.scrollY !== 0 && pathname === prevPathname.current) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
