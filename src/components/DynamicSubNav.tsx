import { useState, useEffect, useRef } from "react";

interface SubNavItem {
  id: string;
  label: string;
}

const DynamicSubNav = () => {
  const [items, setItems] = useState<SubNavItem[]>([]);
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scan for sections with data-submenu-label
    const elements = document.querySelectorAll("[data-submenu-label]");
    const detected: SubNavItem[] = [];
    elements.forEach((el) => {
      const id = el.id;
      const label = el.getAttribute("data-submenu-label");
      if (id && label) {
        detected.push({ id, label });
      }
    });
    setItems(detected);
    if (detected.length > 0) setActive(detected[0].id);
  }, []);

  // Show sub-nav only after the sentinel (placed in-flow before sections) is scrolled past
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis.length > 0) {
          setActive(vis[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: 0 }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    // Auto-scroll active item into view within the nav bar (horizontal only)
    if (!navRef.current || !active) return;
    const activeEl = navRef.current.querySelector(`[data-nav-id="${active}"]`) as HTMLElement | null;
    if (activeEl) {
      // Use scrollLeft on the container instead of scrollIntoView to avoid moving the page
      const container = navRef.current;
      const scrollLeft = activeEl.offsetLeft - container.offsetWidth / 2 + activeEl.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [active]);

  if (items.length === 0) return null;

  return (
    <>
      {/* Sentinel element — when this scrolls out of view, the sticky nav appears */}
      <div ref={sentinelRef} className="h-0 w-0" aria-hidden="true" />
      <div
        className={`sticky top-[72px] z-40 bg-dark-gray/95 backdrop-blur-md border-b border-white/[0.08] transition-all duration-300 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="racing-container">
          <div ref={navRef} className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
            {items.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                data-nav-id={s.id}
                onClick={() => setActive(s.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-heading font-semibold text-xs sm:text-sm uppercase whitespace-nowrap transition-all ${
                  active === s.id
                    ? "bg-electric-cyan/10 text-electric-cyan"
                    : "text-steel-gray hover:text-white"
                }`}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DynamicSubNav;
