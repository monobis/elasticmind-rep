"use client";
import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Carousel } from "@/components/Carousel";
import styles from "./page.module.css";
import { ArrowDown } from "react-feather";
import {
  blogPosts,
  businesses,
  feedbacks,
  priorities,
  services,
} from "@/database/data";
import { CardPriority } from "@/components/CardPriority";
import { CardTechnologyPrimary } from "@/components/CardTechnologyPrimary";
import { CardTechnologySecondary } from "@/components/CardTechnologySecondary";
import { CardService } from "@/components/CardService";
import { CardBusinesses } from "@/components/CardBusinesses";
import { CardFeedback } from "@/components/CardFeedback";
import { SwiperSlide } from "swiper/react";
import { Slider } from "@/components/Slider";
import { useState, useEffect, FormEvent } from "react";
import { BlogItemList } from "@/components/BlogItemList";
import { Footer } from "@/components/Footer";
import { handleScrollToSection } from "@/utils/scrollUtils";

export default function Home() {
  const [service, setService] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [showAllBlogs, setShowAllBlogs] = useState(false);

  function handleChangeService(serviceSelected: string) {
    if (serviceSelected === service) {
      setService("");
    } else {
      setService(serviceSelected);
      setErrorMessage("");
    }
  }

  useEffect(() => {}, [service]);

  function handleSubmit(e: FormEvent, service: string, comment: string) {
    e.preventDefault();
    if (service === "") {
      setErrorMessage("Por favor, selecione um assunto.");
      return;
    }
    setErrorMessage("");
    console.log({ service: service, comment: comment });
  }

  return (
    <main className={styles.container}>
      <Header />
      <section id="home" className={styles.content}>
        {/* Hero */}
        <div className={styles.centerContent}>
          <h1 className={styles.title}>
            Soluções digitais para vender, operar e receber melhor.
          </h1>
          <p className={styles.description}>
            A Elasticmind desenvolve tecnologia aplicada ao negócio — com foco
            em conversão, operação e recebimento. Produtos prontos, projetos sob
            medida e automações inteligentes que conectam software, processo e
            receita.
          </p>
          <button
            className={styles.buttonReview}
            onClick={() => handleScrollToSection("tech")}
          >
            <span className={styles.textButton}>Conheça nossas soluções</span>
            <ArrowDown size={20} />
          </button>
        </div>

        {/* Prioridades */}
        <div id="clients" className={styles.carousel}>
          <div className={styles.carouselCardWrapper}>
            <h2 className={styles.titleCarousel}>Prioridades</h2>
            <div className={styles.carouselDesktop}>
              <Carousel key="carousel-priorities">
                {priorities.map((priority) => (
                  <motion.div
                    key={priority.id}
                    className={styles.containerCard}
                  >
                    <div className={styles.card}>
                      <CardPriority
                        category={priority.category}
                        title={priority.title}
                        listDescription={priority.listDescription}
                      />
                    </div>
                  </motion.div>
                ))}
              </Carousel>
            </div>
            <div className={styles.gridMobile}>
              {priorities.map((priority) => (
                <CardPriority
                  key={priority.id}
                  category={priority.category}
                  title={priority.title}
                  listDescription={priority.listDescription}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Tecnologia
        <div id="technology" className={styles.carousel}>
          <h2 className={styles.titleCarousel}>Tecnologia</h2>
          <div className={styles.carouselDesktop}>
            <Carousel key="carousel-technologies">
              <motion.div className={styles.containerCardTech}>
                <div className={styles.cardTech}>
                  <CardTechnologyPrimary />
                </div>
              </motion.div>
              <motion.div className={styles.containerCardTech}>
                <div className={styles.cardTech}>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                </div>
              </motion.div>
              <motion.div className={styles.containerCardTech}>
                <div className={styles.cardTech}>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                </div>
              </motion.div>
              <motion.div className={styles.containerCardTech}>
                <div className={styles.cardTech}>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                  <div className={styles.cardTechnologySecondary}>
                    <CardTechnologySecondary />
                    <CardTechnologySecondary />
                  </div>
                </div>
              </motion.div>
            </Carousel>
          </div>
          <div className={styles.stackTechMobile}>
            <CardTechnologyPrimary />
            <div className={styles.stackTechGroup}>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
            </div>
            <div className={styles.stackTechGroup}>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
            </div>
            <div className={styles.stackTechGroup}>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
              <div className={styles.stackTechRow}>
                <CardTechnologySecondary />
                <CardTechnologySecondary />
              </div>
            </div>
          </div>
        </div> */}

        {/* Serviços */}
        <section id="services" className={styles.servicesSection}>
          <div className={styles.servicesHeader}>
            <span className={styles.servicesLabel}>Nossas Soluções</span>
            <h2 className={styles.servicesHeading}>
              Tecnologia aplicada
              <br />
              <span className={styles.servicesHeadingAccent}>
                ao seu negócio
              </span>
            </h2>
            <p className={styles.servicesSubtitle}>
              Unimos software, operação e pagamento para entregar resultados
              reais em venda, atendimento e cobrança.
            </p>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                1.000<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>Clientes Atendidos</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                150<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>Projetos Entregues</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                8<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>Anos de Inovação</span>
            </div>
          </div>

          <div id="tech" className={styles.servicesGrid}>
            {services.map((service) => (
              <CardService
                key={service.id}
                title={service.title}
                description={service.description}
                Icon={service.Icon}
              />
            ))}
          </div>
        </section>

        {/* Segmentos */}
        <div id="portfolio" className={styles.businesses}>
          <div className={styles.businessesHeader}>
            <span className={styles.businessesLabel}>Segmentos</span>
            <p className={styles.businessesText}>
              Dependendo da{" "}
              <span className={styles.businessesEmphasis}>maturidade</span> do
              negócio, buscamos{" "}
              <span className={styles.businessesEmphasis}>antecipar</span> e
              resolver os{" "}
              <span className={styles.businessesEmphasis}>
                desafios mais comuns que empresas enfrentam.
              </span>
            </p>
          </div>

          <Carousel key="carousel-businesses">
            {businesses.map((business) => (
              <motion.div
                key={business.id}
                className={styles.containerCardBusinesses}
              >
                <CardBusinesses
                  title={business.title}
                  description={business.description}
                />
              </motion.div>
            ))}
          </Carousel>
        </div>

        <div id="careers" className={styles.imageReinvent}></div>

        {/* Depoimentos */}
        <div className={styles.feedbackContainer}>
          <h2 className={styles.titleCarousel}>Depoimentos</h2>
          <div className={styles.feedbackContent}>
            <h1 className={styles.feedbackTitle}>
              O que nossos clientes dizem
            </h1>
          </div>
          <div className={styles.feedbackSlider}>
            <Slider>
              {feedbacks.map((feedback) => (
                <SwiperSlide key={feedback.id}>
                  <div className={styles.slide}>
                    <CardFeedback
                      image={feedback.image}
                      description={feedback.description}
                      author={feedback.author}
                      stars={feedback.stars}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Slider>
          </div>
        </div>

        {/* Contato */}
        <div id="contact" className={styles.contactContent}>
          <header className={styles.headerContact}>
            <div className={styles.headerContactContainer}>
              <div className={styles.headerDetailContact}></div>
              <h1 className={styles.headerTitle}>COMO PODEMOS AJUDAR?</h1>
              <div className={styles.headerDetailContact}></div>
            </div>
            <span className={styles.headerDescription}>
              Selecione o assunto, deixe um comentário e entraremos em contato
              para entender melhor a sua necessidade.
            </span>
          </header>

          <form
            className={styles.formContact}
            onSubmit={(e: FormEvent) => handleSubmit(e, service, comment)}
          >
            <div className={styles.buttons}>
              <div className={styles.buttonsDivisor}>
                <button
                  onClick={() => handleChangeService("Soluções")}
                  className={`${styles.buttonContact} ${service === "Soluções" && styles.buttonSelected}`}
                  type="button"
                >
                  Soluções
                </button>
                <button
                  onClick={() => handleChangeService("Carreiras")}
                  className={`${styles.buttonContact} ${service === "Carreiras" && styles.buttonSelected}`}
                  type="button"
                >
                  Carreiras
                </button>
              </div>
              <div className={styles.buttonsDivisor}>
                <button
                  onClick={() => handleChangeService("Parcerias e Vendas")}
                  className={`${styles.buttonContact} ${service === "Parcerias e Vendas" && styles.buttonSelected}`}
                  type="button"
                >
                  Parcerias e Vendas
                </button>
                <button
                  onClick={() => handleChangeService("Outro")}
                  className={`${styles.buttonContact} ${service === "Outro" && styles.buttonSelected}`}
                  type="button"
                >
                  Outro
                </button>
              </div>
            </div>

            {errorMessage && (
              <p className={styles.errorMessage}>{errorMessage}</p>
            )}

            <label className={styles.labelComment} htmlFor="comment">
              Comentário (opcional)
            </label>
            <textarea
              className={styles.comment}
              name="comment"
              id="comment"
              placeholder="Seu comentário..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>

            <div className={styles.checkboxContent}>
              <input
                className={styles.checkbox}
                type="checkbox"
                id="checkboxPrivacy"
                name="checkbox"
              />
              <label className={styles.checkboxLabel} htmlFor="checkboxPrivacy">
                Aceito a Política de Privacidade.
              </label>
            </div>

            <div className={styles.checkboxContent}>
              <input
                className={styles.checkbox}
                type="checkbox"
                id="checkboxContact"
                name="checkbox"
              />
              <label className={styles.checkboxLabel} htmlFor="checkboxContact">
                Concordo em ser contatado pelo e-mail informado.
              </label>
            </div>

            <button type="submit" className={styles.buttonSubmit}>
              Enviar
            </button>
          </form>
        </div>

        {/* Blog */}
        <div id="blog" className={styles.blogContent}>
          <h1 className={styles.blogListTitle}>Blog</h1>
          <div className={styles.blogList}>
            {blogPosts
              .slice(0, showAllBlogs ? blogPosts.length : 3)
              .map((post) => (
                <BlogItemList
                  key={post.id}
                  image={post.image}
                  title={post.title}
                  description={post.description}
                />
              ))}
            <button
              onClick={() => setShowAllBlogs(!showAllBlogs)}
              className={styles.buttonReadMoreBlogs}
            >
              {showAllBlogs ? "Ver posts recentes" : "Ver mais posts"}
            </button>
          </div>
        </div>

        <div className={styles.footer}>
          <Footer />
        </div>
      </section>
    </main>
  );
}
