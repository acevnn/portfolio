import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tracks which section is currently being read.
 *
 * Observes the <section> elements themselves (not just their headings) and
 * treats a thin band around the upper-middle of the viewport as the
 * "reading line", so the active item stays correct while scrolling through
 * long sections where no heading is on screen.
 */
export const useScrollSpy = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");
  const lockRef = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return;
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActiveSection(hit.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // The last section is often too short to reach the reading line.
    const onScroll = () => {
      if (lockRef.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom && elements.length) {
        setActiveSection(elements[elements.length - 1].id);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(unlockTimer.current);
    };
  }, [sectionIds]);

  const manuallySetActive = useCallback((id: string) => {
    lockRef.current = true;
    setActiveSection(id);
    window.clearTimeout(unlockTimer.current);
    unlockTimer.current = window.setTimeout(() => {
      lockRef.current = false;
    }, 900);
  }, []);

  return { activeSection, manuallySetActive };
};

/** Adds `is-visible` to `.reveal` elements once they scroll into view. */
export function observeReveal(selector = ".reveal") {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(selector).forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}
