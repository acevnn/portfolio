import styles from "./Reviews.module.scss";
import { REVIEWS } from "@/constants";

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading">
      <h2 className={styles["heading-reviews"]} id="reviews-heading">
        Performance Reviews
      </h2>
      <ul className={styles.reviews}>
        {REVIEWS.map((review) => (
          <li key={review.id} className={`${styles["reviews__item"]} reveal`}>
            <figure>
              <blockquote>
                <p>{review.paragraph}</p>
              </blockquote>
              <figcaption>{review.name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
