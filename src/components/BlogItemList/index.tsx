import Image, { StaticImageData } from "next/image";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { ArrowRight } from "react-feather";

interface IBlogItemListProps {
  image: StaticImageData;
  title: string;
  description: string;
}

export function BlogItemList({
  image,
  title,
  description,
}: IBlogItemListProps) {
  const router = useRouter();

  return (
    <article className={styles.container}>
      <div className={styles.imageWrapper}>
        <Image
          className={styles.imageBanner}
          width={450}
          height={300}
          src={image}
          alt="Blog Banner"
        />
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <button
          className={styles.button}
          onClick={() => router.push("/articles")}
        >
          <span>Read More</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}
