import { TagProps } from "../interfaces";
import styles from "./Tag.module.scss";

export default function Tag({ items }: TagProps) {
  if (!items.length) return null;

  return (
    <ul className={styles.tag} aria-label="Technologies">
      {items.map((item) => (
        <li className={styles["tag__item"]} key={item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
