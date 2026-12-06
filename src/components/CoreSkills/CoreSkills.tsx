import { CORE_SKILLS } from "@/constants";
import styles from "./CoreSkills.module.scss";

export default function CoreSkills() {
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <h2 className={styles["skill-title"]} id="skills-heading">
        Core Skills
      </h2>
      <div className={styles.skill}>
        <dl className={styles["skill__skills"]}>
          {CORE_SKILLS.map((skill) => (
            <div key={skill.id} className={styles["skill__container"]}>
              <dt className={styles["skill__heading"]}>{skill.heading}:</dt>
              <dd>{skill.paragraph}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
