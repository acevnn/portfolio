import { ExternalLink } from "lucide-react";

import styles from "./Projects.module.scss";
import { POKEMON, WEBSTORE } from "@/constants";

const byId = <T extends { id: number }>(list: T[], id: number) =>
  list.find((item) => item.id === id);

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 className={styles["heading-project"]} id="projects-heading">
        Projects
      </h2>
      <div className={styles.project}>
        <a
          href="https://firstgenn.netlify.app/"
          target="_blank"
          rel="noreferrer noopener"
        >
          <article className={styles["project__masonry"]}>
            <img
              src="/pokemon1stgen.png"
              alt="Screenshot of the Pokémon browsing cards app"
              width={1901}
              height={904}
              loading="lazy"
              decoding="async"
            />
            <div className={styles["project__external-link"]}>
              <h3 className={styles["project__project-heading"]}>
                Pokémon Browsing Cards — In Progress
                <ExternalLink size={14} aria-hidden="true" />
              </h3>

              <h4 className={styles["project__tech-stack"]}>
                {byId(POKEMON, 1)?.heading}
              </h4>

              <h5 className={styles["project__sub-heading"]}>
                {byId(POKEMON, 2)?.frontend}
              </h5>

              <ul>
                {POKEMON.filter((item) => item.paragraph).map((data) => (
                  <li key={data.id} className={styles["project__list-item"]}>
                    {data.paragraph}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </a>

        <a
          href="https://nino-acev-scandiweb-store.netlify.app/all"
          target="_blank"
          rel="noreferrer noopener"
        >
          <article className={styles["project__masonry"]}>
            <img
              src="/project-web-store.png"
              alt="Screenshot of the Scandiweb web store app"
              width={1472}
              height={710}
              loading="lazy"
              decoding="async"
            />
            <div className={styles["project__external-link"]}>
              <h3 className={styles["project__project-heading"]}>
                🛍️ Scandiweb Store{" "}
                <ExternalLink size={14} aria-hidden="true" />
              </h3>

              <h4 className={styles["project__tech-stack"]}>
                {byId(WEBSTORE, 1)?.heading}
              </h4>

              <h5 className={styles["project__sub-heading"]}>
                {byId(WEBSTORE, 2)?.backend}
              </h5>

              <ul>
                {WEBSTORE.filter(
                  (item) => item.id <= 3 && item.paragraph,
                ).map((data) => (
                  <li key={data.id} className={styles["project__list-item"]}>
                    {data.paragraph}
                  </li>
                ))}
              </ul>

              <h5 className={styles["project__sub-heading"]}>
                {byId(WEBSTORE, 4)?.frontend}
              </h5>

              <ul>
                {WEBSTORE.filter((item) => item.id > 3 && item.paragraph).map(
                  (data) => (
                    <li key={data.id} className={styles["project__list-item"]}>
                      {data.paragraph}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </article>
        </a>
      </div>
    </section>
  );
}
