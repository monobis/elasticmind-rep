import Image, { StaticImageData } from "next/image";
import styles from "./styles.module.css";
import { StarIcon } from "../Icons/StarIcon";

interface ICardFeedbackProps {
  image: StaticImageData;
  description: string;
  author: string;
  stars: number;
}

export function CardFeedback({
  image,
  description,
  author,
  stars,
}: ICardFeedbackProps) {
  return (
    <article className={styles.container}>
      <div className={styles.stars}>
        {Array.from({ length: stars }, (_, index) => (
          <span key={index} className={styles.icon}>
            <StarIcon width={18} height={18} />
          </span>
        ))}
      </div>

      <p className={styles.content}>"{description}"</p>

      <div className={styles.footer}>
        <Image
          src={image}
          alt="Client Image"
          width={52}
          height={52}
          className={styles.clientImage}
        />
        <span className={styles.author}>{author}</span>
      </div>

      <div className={styles.glowAccent} />
    </article>
  );
}
