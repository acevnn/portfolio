import { useEffect, useRef } from "react";
import styles from "./MouseLight.module.scss";

/**
 * Cursor spotlight. Writes the pointer position to CSS custom properties once
 * per animation frame instead of calling setState on every mousemove (which
 * re-rendered the component dozens of times per second).
 * Skipped entirely on touch devices, where there is no cursor to follow.
 */
export default function MouseLight() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    el.dataset.active = "true";
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className={styles["mouse-light"]} aria-hidden="true" />;
}
