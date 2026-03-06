"use client";
import { useState, useEffect } from "react";
import styles from "./page.module.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, ChevronDown } from "react-feather";
import { useGet } from "@/hooks/use-api";

interface Article {
  id: string;
  title: string;
  description: string;
  image: string | null;
  slug: string;
  createdAt: string;
}

interface ArticleData {
  articles: Article[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export default function Articles() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [allArticles, setAllArticles] = useState<Article[]>([]);

  const { data, isLoading } = useGet<ArticleData>(
    `/api/articles?page=${page}&limit=6`,
  );

  useEffect(() => {
    if (!data?.articles) return;
    setAllArticles((prev) => {
      const existingIds = new Set(prev.map((a) => a.id));
      const newOnes = data.articles.filter((a) => !existingIds.has(a.id));
      return [...prev, ...newOnes];
    });
  }, [data]);

  const featured = allArticles[0] ?? null;
  const rest = allArticles.slice(1);
  const hasMore = data?.pagination && page < data.pagination.totalPages;

  return (
    <main className={styles.main}>
      <Header />

      {/* ── Hero / Featured ─────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroNoise} />
        <div className={styles.heroGlow} />
        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeDot} />
          Destaque
        </div>

        {featured && (
          <>
            {featured.image && (
              <div className={styles.heroImageWrapper}>
                <img
                  src={featured.image}
                  alt={featured.title}
                  className={styles.heroImage}
                />
                <div className={styles.heroImageOverlay} />
              </div>
            )}

            <div className={styles.heroContent}>
              <p className={styles.heroLabel}>Artigo em destaque</p>
              <h1 className={styles.heroTitle}>{featured.title}</h1>
              <p className={styles.heroDescription}>{featured.description}</p>
              <button
                className={styles.heroButton}
                onClick={() => router.push(`/articles/${featured.slug}`)}
              >
                <span>Ler artigo</span>
                <ArrowRight size={16} />
              </button>
            </div>

            <div className={styles.heroMeta}>
              <Clock size={12} />
              <span>{formatDate(featured.createdAt)}</span>
            </div>
          </>
        )}

        {isLoading && !featured && <div className={styles.heroSkeleton} />}
      </section>

      {/* ── Grid ────────────────────────────────── */}
      <section className={styles.articlesSection}>
        <header className={styles.sectionHeader}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.eyebrowLine} />
            <span>ELASTICMIND — BLOG</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Tecnologia aplicada
            <br />
            ao negócio
          </h2>
          <p className={styles.sectionDescription}>
            Conteúdo sobre venda, operação e recebimento para empresas que
            querem crescer com inteligência.
          </p>
        </header>

        <div className={styles.articlesGrid}>
          {rest.map((article, i) => (
            <article
              key={article.id}
              className={styles.card}
              style={{ animationDelay: `${i * 60}ms` }}
              onClick={() => router.push(`/articles/${article.slug}`)}
            >
              <div className={styles.cardImageWrapper}>
                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.title}
                    className={styles.cardImage}
                  />
                ) : (
                  <div className={styles.cardImageFallback} />
                )}
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <Clock size={11} />
                  <span>{formatDate(article.createdAt)}</span>
                </div>
                <h3 className={styles.cardTitle}>{article.title}</h3>
                <p className={styles.cardDescription}>{article.description}</p>
                <span className={styles.cardLink}>
                  Ler artigo <ArrowRight size={13} />
                </span>
              </div>
            </article>
          ))}

          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.skeletonCard} />
            ))}
        </div>

        {!isLoading && hasMore && (
          <div className={styles.loadMoreWrapper}>
            <button
              className={styles.loadMoreButton}
              onClick={() => setPage((p) => p + 1)}
            >
              <span>Ver mais artigos</span>
              <ChevronDown size={16} />
            </button>
          </div>
        )}

        {!isLoading && allArticles.length === 0 && (
          <div className={styles.emptyState}>
            <p>Nenhum artigo publicado ainda.</p>
          </div>
        )}
      </section>

      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </main>
  );
}
