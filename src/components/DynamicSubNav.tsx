import { useState, useEffect, useRef } from "react";

interface SubNavItem {
  id: string;
  label: string;
}

const DynamicSubNav = () => {
  const [items, setItems] = useState<SubNavItem[]>([]);
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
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
    // Auto-scroll active item into view in the nav
    if (!navRef.current || !active) return;
    const activeEl = navRef.current.querySelector(`[data-nav-id="${active}"]`);
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [active]);

  if (items.length === 0) return null;

  return (
    <div className="sticky top-[72px] z-40 bg-dark-gray/95 backdrop-blur-md border-b border-white/[0.08]">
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
  );
};

export default DynamicSubNav;
