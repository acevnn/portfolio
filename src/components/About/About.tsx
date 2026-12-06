import styles from "./About.module.scss";
import { ABOUT } from "@/constants";

function About() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 className={styles["heading-about"]} id="about-heading">
        About
      </h2>
      <div className={styles.about}>
        {ABOUT.map((item) => (
          <p key={item.id}>
            {item.id === 3 ? (
              <>
                Before transitioning fully into frontend after graduating, I
                worked as a cybersecurity engineer—and had the chance to develop
                a website for the{" "}
                <a
                  href="https://ia.gov.mk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Intelligence Agency of North Macedonia
                </a>
                .
              </>
            ) : (
              item.paragraph
            )}
          </p>
        ))}
      </div>
    </section>
  );
}

export default About;
