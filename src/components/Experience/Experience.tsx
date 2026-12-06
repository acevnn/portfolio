import { useEffect, useRef } from "react";

import styles from "./Experience.module.scss";
import { EXPERIENCES } from "@/constants";
import Tag from "@/components/Tag/Tag";

export default function Experience() {
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight;
      const end = -rect.height;
      const progress = Math.min(
        100,
        Math.max(0, ((start - rect.top) / (start - end)) * 100),
      );
      el.style.setProperty("--progress", `${progress}%`);
    };

    // Throttle to one layout read per frame.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-heading">
      <h2 className={styles["heading-experience"]} id="experience-heading">
        Professional Experience
      </h2>

      <div ref={listRef} className={styles.experience}>
        <div className={styles.progress} aria-hidden="true" />
        <ol className={styles["experience__wrapper"]}>
          {EXPERIENCES.map((experience) => (
            <li key={experience.id} className="reveal">
              <header>{experience.time}</header>

              <div className={styles["experience__container"]}>
                <h3 className={styles["experience__heading"]}>
                  {experience.role}
                </h3>
                {experience.paragraph && (
                  <p>
                    {Array.isArray(experience.paragraph)
                      ? experience.paragraph.join("")
                      : experience.paragraph}
                  </p>
                )}
                <Tag items={experience.tags} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
