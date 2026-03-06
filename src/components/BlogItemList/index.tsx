import Image from "next/image";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { ArrowRight } from "react-feather";

interface IBlogItemListProps {
  image: string | null;
  title: string;
  description: string;
  slug: string;
}

export function BlogItemList({
  image,
  title,
  description,
  slug,
}: IBlogItemListProps) {
  const router = useRouter();

  return (
    <article className={styles.container}>
      <div className={styles.imageWrapper}>
        {image ? (
          <Image
            className={styles.imageBanner}
            width={450}
            height={300}
            src={image}
            alt={title}
          />
        ) : (
          <div className={styles.imageFallback} />
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.textBlock}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </div>
        <button
          className={styles.button}
          onClick={() => router.push(`/articles/${slug}`)}
        >
          <span>Ver mais</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}
