"use client";
import { Header } from "@/components/Header";
import styles from "@/app/page.module.css";
import { ArrowDown } from "react-feather";
import { businesses, feedbacks, priorities, services } from "@/database/data";
import { CardPriority } from "@/components/CardPriority";
import { CardService } from "@/components/CardService";
import { CardBusinesses } from "@/components/CardBusinesses";
import { CardFeedback } from "@/components/CardFeedback";
import { SwiperSlide } from "swiper/react";
import { Slider } from "@/components/Slider";
import { useState, useEffect } from "react";
import { BlogItemList } from "@/components/BlogItemList";
import { Footer } from "@/components/Footer";
import { handleScrollToSection } from "@/utils/scrollUtils";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useGet, usePost } from "@/hooks/use-api";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório."),
  email: z
    .string()
    .min(1, "E-mail é obrigatório.")
    .email("Informe um e-mail válido."),
  phone: z.string().optional(),
  comment: z.string().optional(),
  acceptPrivacy: z.literal(true, {
    message: "Você deve aceitar a Política de Privacidade.",
  }),
  acceptContact: z.literal(true, {
    message: "Você deve concordar em ser contatado.",
  }),
});

type ContactFormData = z.infer<typeof contactSchema>;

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

interface HomeClientProps {
  initialArticles: Article[];
  initialTotalPages: number;
}

export function HomeClient({
  initialArticles,
  initialTotalPages,
}: HomeClientProps) {
  const [service, setService] = useState<string>("");
  const [serviceError, setServiceError] = useState<string>("");
  const [articlesPage, setArticlesPage] = useState(1);
  const [allArticles, setAllArticles] = useState<Article[]>(initialArticles);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const { data: articleData, isLoading: isLoadingArticles } =
    useGet<ArticleData>(`/api/articles?page=${articlesPage}&limit=3`, {
      enabled: articlesPage > 1,
    });

  useEffect(() => {
    if (!articleData?.articles) return;
    setAllArticles((prev) => {
      const existingIds = new Set(prev.map((a) => a.id));
      const newOnes = articleData.articles.filter(
        (a) => !existingIds.has(a.id),
      );
      return [...prev, ...newOnes];
    });
  }, [articleData]);

  const currentTotalPages =
    articleData?.pagination.totalPages ?? initialTotalPages;
  const hasMore = articlesPage < currentTotalPages;

  const { mutate: sendContact, isPending } = usePost("/api/message", {
    onSuccess: () => {
      toast.success("Mensagem enviada! Entraremos em contato em breve.");
      setService("");
      reset();
    },
    onError: () => toast.error("Erro ao enviar mensagem. Tente novamente."),
  });

  function handleChangeService(serviceSelected: string) {
    if (serviceSelected === service) {
      setService("");
    } else {
      setService(serviceSelected);
      setServiceError("");
    }
  }

  function onSubmit(data: ContactFormData) {
    if (!service) {
      setServiceError("Por favor, selecione um assunto.");
      return;
    }
    setServiceError("");
    sendContact({
      name: data.name,
      email: data.email,
      phone: data.phone ?? null,
      service,
      comment: data.comment ?? null,
    });
  }

  return (
    <main className={styles.container}>
      <Header />
      <section id="home" className={styles.content}>
        <div className={styles.centerContent}>
          <span className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowDot} />
            Tecnologia para o seu negócio
          </span>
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
            <ArrowDown size={18} />
          </button>
        </div>

        <div id="clients" className={styles.carousel}>
          <div className={styles.carouselCardWrapper}>
            <h2 className={styles.titleCarousel}>Prioridades</h2>
            <div className={styles.prioritiesGrid}>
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

          <Slider
            slidesPerView={1.2}
            spaceBetween={12}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 12 },
              1024: { slidesPerView: 3, spaceBetween: 16 },
            }}
          >
            {businesses.map((business) => (
              <SwiperSlide key={business.id}>
                <CardBusinesses
                  title={business.title}
                  description={business.description}
                />
              </SwiperSlide>
            ))}
          </Slider>
        </div>

        <div id="careers" className={styles.imageReinvent}></div>

        <div className={styles.feedbackContainer}>
          <h2 className={styles.titleCarousel}>Depoimentos</h2>
          <div className={styles.feedbackContent}>
            <h1 className={styles.feedbackTitle}>
              O que nossos clientes dizem
            </h1>
          </div>
          <div className={styles.feedbackGrid}>
            {feedbacks.map((feedback) => (
              <CardFeedback
                key={feedback.id}
                image={feedback.image}
                description={feedback.description}
                author={feedback.author}
                stars={feedback.stars}
              />
            ))}
          </div>
        </div>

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
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className={styles.leadFields}>
              <div className={styles.leadField}>
                <input
                  className={`${styles.leadInput} ${errors.name ? styles.leadInputError : ""}`}
                  placeholder="Seu nome *"
                  {...register("name")}
                />
                {errors.name && (
                  <p className={styles.errorMessage}>{errors.name.message}</p>
                )}
              </div>

              <div className={styles.leadField}>
                <input
                  className={`${styles.leadInput} ${errors.email ? styles.leadInputError : ""}`}
                  placeholder="Seu e-mail *"
                  type="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className={styles.errorMessage}>{errors.email.message}</p>
                )}
              </div>

              <div className={styles.leadField}>
                <input
                  className={styles.leadInput}
                  placeholder="Telefone / WhatsApp (opcional)"
                  type="tel"
                  {...register("phone")}
                />
              </div>
            </div>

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

            {serviceError && (
              <p className={styles.errorMessage}>{serviceError}</p>
            )}

            <label className={styles.labelComment} htmlFor="comment">
              Comentário (opcional)
            </label>
            <textarea
              className={styles.comment}
              id="comment"
              placeholder="Seu comentário..."
              {...register("comment")}
            />

            <div className={styles.checkboxContent}>
              <input
                className={`${styles.checkbox} ${errors.acceptPrivacy ? styles.checkboxError : ""}`}
                type="checkbox"
                id="checkboxPrivacy"
                {...register("acceptPrivacy")}
              />
              <label className={styles.checkboxLabel} htmlFor="checkboxPrivacy">
                Aceito a Política de Privacidade.
              </label>
            </div>
            {errors.acceptPrivacy && (
              <p className={styles.errorMessage}>
                {errors.acceptPrivacy.message}
              </p>
            )}

            <div className={styles.checkboxContent}>
              <input
                className={`${styles.checkbox} ${errors.acceptContact ? styles.checkboxError : ""}`}
                type="checkbox"
                id="checkboxContact"
                {...register("acceptContact")}
              />
              <label className={styles.checkboxLabel} htmlFor="checkboxContact">
                Concordo em ser contatado pelo e-mail informado.
              </label>
            </div>
            {errors.acceptContact && (
              <p className={styles.errorMessage}>
                {errors.acceptContact.message}
              </p>
            )}

            <button
              type="submit"
              className={styles.buttonSubmit}
              disabled={isPending}
            >
              {isPending ? "Enviando..." : "Enviar"}
            </button>
          </form>
        </div>

        <div id="blog" className={styles.blogContent}>
          <h1 className={styles.blogListTitle}>Blog</h1>
          <div className={styles.blogList}>
            {allArticles.map((article) => (
              <BlogItemList
                key={article.id}
                image={article.image as string}
                title={article.title}
                description={article.description}
                slug={article.slug}
              />
            ))}

            {isLoadingArticles && (
              <div className={styles.blogLoading}>
                <div className={styles.blogSpinner} />
              </div>
            )}

            {!isLoadingArticles && hasMore && (
              <button
                onClick={() => setArticlesPage((p) => p + 1)}
                className={styles.buttonReadMoreBlogs}
              >
                Ver mais posts
              </button>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
