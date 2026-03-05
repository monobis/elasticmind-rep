"use client";
import { useState } from "react";
import styles from "./page.module.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CardArticle } from "@/components/CardArticle";
import { articles } from "@/database/data";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function Articles() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("TODOS");

  const categories = [
    "TODOS",
    "POPULARES",
    "RECENTES",
    "ELASTICMIND",
    "NOTÍCIAS",
    "MUNDO",
  ];

  const principalArticle = articles.find(
    (article) => article.principal === true,
  );

  const filteredArticles =
    selectedCategory === "TODOS"
      ? articles.filter((article) => !article.principal)
      : articles.filter(
          (article) =>
            !article.principal &&
            article.category.toLowerCase() === selectedCategory.toLowerCase(),
        );

  return (
    <main className={styles.main}>
      <Header />

      <section className={styles.hero}>
        <div className={styles.heroNoise} />
        <div className={styles.heroGlow} />

        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeDot} />
          Destaque
        </div>

        <div className={styles.heroContent}>
          <p className={styles.heroLabel}>Artigo principal</p>
          <h1 className={styles.heroTitle}>
            {principalArticle && principalArticle.title}
          </h1>

          <p className={styles.heroDescription}>
            {principalArticle && principalArticle.description}
          </p>

          <button
            className={styles.heroButton}
            onClick={() =>
              principalArticle &&
              router.push(`/articles/${principalArticle.id}`)
            }
          >
            <span>Ler artigo</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8H13M13 8L9 4M13 8L9 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className={styles.heroMeta}>
          {principalArticle && (
            <>
              <span className={styles.heroCategory}>
                {principalArticle.category}
              </span>
              <span className={styles.heroDivider}>·</span>
              <span className={styles.heroAuthor}>
                {principalArticle.author}
              </span>
            </>
          )}
        </div>
      </section>

      <section className={styles.categoriesWrapper}>
        <Swiper spaceBetween={8} slidesPerView="auto" grabCursor={true}>
          {categories.map((category, index) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <button
                className={`${styles.categoryChip} ${
                  selectedCategory === category ? styles.categoryChipActive : ""
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className={styles.articlesSection} id="articles">
        <header className={styles.sectionHeader}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.eyebrowLine} />
            <span>ELASTICMIND — {new Date().getFullYear()}</span>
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
          {filteredArticles.map((article) => (
            <CardArticle
              key={article.id}
              id={article.id}
              image={article.image}
              sector={article.sector}
              title={article.title}
              description={article.description}
              author={article.author}
              authorPosition={article.authorPosition}
              category={article.category}
            />
          ))}
        </div>
      </section>

      <div className={styles.footer}>
        <Footer />
      </div>
    </main>
  );
}
