"use client";
import styles from "./styles.module.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useGet } from "@/hooks/use-api";
import { ArrowLeft, Clock } from "react-feather";
import Image from "next/image";

interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  image: string | null;
  slug: string;
  published: boolean;
  createdAt: string;
}

interface ArticleDetailsProps {
  params: {
    slug: string;
  };
}

export default function ArticleDetails({ params }: ArticleDetailsProps) {
  const router = useRouter();
  const { slug } = params;

  const { data: article, isLoading } = useGet<Article>(`/api/articles/${slug}`);

  useEffect(() => {
    if (!isLoading && !article) {
      router.push("/articles");
    }
  }, [article, isLoading, router]);

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  if (isLoading) {
    return (
      <main className={styles.page}>
        <Header />
        <div className={styles.loadingState}>
          <div className={styles.spinner} />
        </div>
        <Footer />
      </main>
    );
  }

  if (!article) return null;

  return (
    <main className={styles.page}>
      <Header />

      <section className={styles.hero}>
        {article.image ? (
          <div className={styles.heroImageWrapper}>
            <Image
              src={article.image}
              alt={article.title}
              fill
              className={styles.heroImage}
              priority
            />
            <div className={styles.heroOverlay} />
          </div>
        ) : (
          <div className={styles.heroNoImage} />
        )}

        <div className={styles.heroContent}>
          <button
            className={styles.backButton}
            onClick={() => router.push("/articles")}
          >
            <ArrowLeft size={13} />
            <span>Voltar para artigos</span>
          </button>

          <span className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Elasticmind — Blog
          </span>

          <h1 className={styles.title}>{article.title}</h1>
          <p className={styles.description}>{article.description}</p>

          <div className={styles.meta}>
            <Clock size={12} />
            <span>{formatDate(article.createdAt)}</span>
          </div>
        </div>
      </section>

      <section className={styles.articleContent}>
        <div
          className={styles.articleBody}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </section>

      <div className={styles.footer}>
        <Footer />
      </div>
    </main>
  );
}
