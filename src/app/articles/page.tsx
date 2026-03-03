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
    <main>
      <Header />

      <section className={styles.container}>
        <div className={styles.coreContent}>
          <h1 className={styles.coreTitle}>
            {principalArticle && principalArticle.title}
          </h1>

          <div className={styles.coreDescriptionContainer}>
            <p className={styles.coreDescription}>
              {principalArticle && principalArticle.description}
            </p>
          </div>

          <button
            className={styles.buttonReadMore}
            onClick={() =>
              principalArticle &&
              router.push(`/articles/${principalArticle.id}`)
            }
          >
            Ler mais
          </button>
        </div>

        <section className={styles.categoriesContainer}>
          <Swiper spaceBetween={10} slidesPerView={"auto"} grabCursor={true}>
            {categories.map((category, index) => (
              <SwiperSlide key={index} style={{ width: "auto" }}>
                <h2
                  className={`${styles.articleCategory} ${
                    selectedCategory === category ? styles.articleSelected : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </h2>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className={styles.articlesContainer} id="articles">
          <header className={styles.articlesHeader}>
            <h1 className={styles.titleArticlesList}>
              <span className={styles.titleArticlesEmphasis}>ELASTICMIND</span>{" "}
              artigos em 2024
            </h1>
            <p className={styles.descriptionArticlesHeader}>
              Tecnologia aplicada ao negócio — conteúdo sobre venda, operação e
              recebimento para empresas que querem crescer com inteligência.
            </p>
          </header>

          <section className={styles.articles}>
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
          </section>
        </section>
      </section>

      <div className={styles.footer}>
        <Footer />
      </div>
    </main>
  );
}
