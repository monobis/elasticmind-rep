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
      setErrorMessage("Please select a service.");
      return;
    }
    setErrorMessage("");
    console.log({ service: service, comment: comment });
  }

  return (
    <main className={styles.container}>
      <Header />
      <section id="home" className={styles.content}>
        <div className={styles.centerContent}>
          <h1 className={styles.title}>
            Thought leaders In Front End digital Transformation
          </h1>
          <p className={styles.description}>
            Elasticmind is more than just a software development company. We're
            a team of people driven by innovation who pull off the impossible
            with the blend of the brightest technological minds and edge
            technologies.
          </p>
          <button
            className={styles.buttonReview}
            onClick={() => handleScrollToSection("tech")}
          >
            <span className={styles.textButton}>Review our tech stack</span>
            <ArrowDown size={20} />
          </button>
        </div>

        <div id="clients" className={styles.carousel}>
          <div className={styles.carouselCardWrapper}>
            <h2 className={styles.titleCarousel}>Priorities</h2>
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

        <div id="technology" className={styles.carousel}>
          <h2 className={styles.titleCarousel}>Technology</h2>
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
        </div>

        <section id="services" className={styles.servicesSection}>
          <div className={styles.servicesHeader}>
            <span className={styles.servicesLabel}>Our Services</span>
            <h2 className={styles.servicesHeading}>
              Delivering Future
              <br />
              <span className={styles.servicesHeadingAccent}>
                Digital Services
              </span>
            </h2>
            <p className={styles.servicesSubtitle}>
              We bring together technology and creativity to build products that
              scale, perform, and delight.
            </p>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                1,000<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>
                Satisfied Clients Worldwide
              </span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                150<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statNumber}>
                8<span className={styles.statPlus}>+</span>
              </span>
              <span className={styles.statLabel}>Years of Innovation</span>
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
          <h2 className={styles.titleCarousel}>Businesses</h2>
          <div className={styles.businessesContent}>
            <p className={styles.businessesText}>
              Depending on{" "}
              <span className={styles.businessesEmphasis}>business</span>{" "}
              maturity, we try to{" "}
              <span className={styles.businessesEmphasis}>anticipate</span> and
              cover the most common{" "}
              <span className={styles.businessesEmphasis}>
                challenges companies face.
              </span>
            </p>
            <Carousel key="carousel-businesses">
              {businesses.map((business) => (
                <motion.div
                  key={business.id}
                  className={styles.containerCardBusinesses}
                >
                  <div className={styles.card}>
                    <CardBusinesses
                      title={business.title}
                      description={business.description}
                    />
                  </div>
                </motion.div>
              ))}
            </Carousel>
          </div>
        </div>

        <div id="careers" className={styles.imageReinvent}></div>

        <div className={styles.feedbackContainer}>
          <h2 className={styles.titleCarousel}>Feedbacks</h2>
          <div className={styles.feedbackContent}>
            <h1 className={styles.feedbackTitle}>Feedbacks from Our Clients</h1>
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

        <div id="contact" className={styles.contactContent}>
          <header className={styles.headerContact}>
            <div className={styles.headerContactContainer}>
              <div className={styles.headerDetailContact}></div>
              <h1 className={styles.headerTitle}>HOW CAN WE HELP YOU?</h1>
              <div className={styles.headerDetailContact}></div>
            </div>
            <span className={styles.headerDescription}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              eiusmod tempor .
            </span>
          </header>

          <form
            className={styles.formContact}
            onSubmit={(e: FormEvent) => handleSubmit(e, service, comment)}
          >
            <div className={styles.buttons}>
              <div className={styles.buttonsDivisor}>
                <button
                  onClick={() => handleChangeService("Services")}
                  className={`${styles.buttonContact} ${service === "Services" && styles.buttonSelected}`}
                  type="button"
                >
                  Services
                </button>
                <button
                  onClick={() => handleChangeService("Careers")}
                  className={`${styles.buttonContact} ${service === "Careers" && styles.buttonSelected}`}
                  type="button"
                >
                  Careers
                </button>
              </div>
              <div className={styles.buttonsDivisor}>
                <button
                  onClick={() => handleChangeService("Partnerships & Sales")}
                  className={`${styles.buttonContact} ${service === "Partnerships & Sales" && styles.buttonSelected}`}
                  type="button"
                >
                  Partnerships & Sales
                </button>
                <button
                  onClick={() => handleChangeService("Other")}
                  className={`${styles.buttonContact} ${service === "Other" && styles.buttonSelected}`}
                  type="button"
                >
                  Other
                </button>
              </div>
            </div>

            {errorMessage && (
              <p className={styles.errorMessage}>{errorMessage}</p>
            )}

            <label className={styles.labelComment} htmlFor="comment">
              Comment ( optional )
            </label>
            <textarea
              className={styles.comment}
              name="comment"
              id="comment"
              placeholder="Your comment..."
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
                I accept your Privacy policy.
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
                I agree to be contacted by provided email.
              </label>
            </div>

            <button type="submit" className={styles.buttonSubmit}>
              Submit
            </button>
          </form>
        </div>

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
              {showAllBlogs ? "Read Recent Blogs" : "Read More Blogs"}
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
