import { useEffect, useRef, useState } from "react";

export function useHeaderScroll() {
  const heroCtaRef = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroCtaPassed, setHeroCtaPassed] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 0);
      const cta = heroCtaRef.current;
      // The fixed header covers the top 80px once the page has scrolled.
      setHeroCtaPassed(window.scrollY > 0 && cta !== null && cta.getBoundingClientRect().bottom <= 80);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { heroCtaRef, scrolled, heroCtaPassed };
}