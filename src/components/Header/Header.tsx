import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

import GithubIcon from "@/assets/Icons/GithubIcon";
import LinkedinIcon from "@/assets/Icons/LinkedinIcon";
import profileImage from "@/assets/NA-Photo.png";
import { sectionIds } from "@/constants";
import { useScrollSpy } from "@/hooks";
import styles from "./Header.module.scss";

const summaryVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: 0.3 },
  },
};

function Header() {
  const isDesktop = useMediaQuery({ minWidth: 992 });
  const { activeSection, manuallySetActive } = useScrollSpy(sectionIds);

  return (
    <header className={styles.header}>
      <div className={styles["header__about-wrapper"]}>
        <img
          className={styles["header__profile-picture"]}
          src={profileImage}
          alt="Portrait of Nikola-Nino Acev"
          width={626}
          height={527}
          fetchPriority="high"
        />
        <motion.div
          variants={summaryVariants}
          initial="hidden"
          animate="visible"
          className={styles["header__summary"]}
        >
          <h1>
            <Link to="/">Nino Acev</Link>
          </h1>
          <p className={styles["header__heading-intro"]}>
            Frontend Web Engineer
          </p>
          <p className={styles["header__intro"]}>
            I build accessible, pixel-perfect and user-friendly digital
            experiences for the web.
          </p>
          <div className={styles["header__cta-wrapper"]}>
            <a
              className={styles["header__cta"]}
              href="mailto:ninoacev@gmail.com"
            >
              Get in Touch
            </a>
            <span className={styles["header__availability"]}>
              <span className={styles["header__circle"]} aria-hidden="true" />
              Available for Hire
            </span>
          </div>
        </motion.div>
        {isDesktop && (
          <nav aria-label="Sections">
            <ul className={styles["header__nav"]}>
              {sectionIds.map((id) => (
                <li className={styles["header__list-item"]} key={id}>
                  <a
                    className={`${styles["header__link"]} ${activeSection === id ? styles["header__link--active"] : ""}`}
                    href={`#${id}`}
                    aria-current={activeSection === id ? "true" : undefined}
                    onClick={() => manuallySetActive(id)}
                  >
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <ul className={styles["header__social"]}>
          <li>
            <a
              className={styles["header__social-icon"]}
              href="https://github.com/acevnn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <GithubIcon width={24} height={24} classname="icon" />
            </a>
          </li>
          <li>
            <a
              className={styles["header__social-icon"]}
              href="https://www.linkedin.com/in/nino-acev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <LinkedinIcon width={24} height={24} classname="icon" />
            </a>
          </li>
          <li>
            <a
              className={styles["header__resume"]}
              href="/Nikola-Nino-Acev_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileDown aria-hidden="true" />
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
