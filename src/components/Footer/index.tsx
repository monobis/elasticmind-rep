"use client";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { handleScrollToSection } from "@/utils/scrollUtils";
import { GitHub, Linkedin, Twitter, Instagram } from "react-feather";

export function Footer() {
  const router = useRouter();

  return (
    <footer className={styles.containerFooter}>
      <div className={styles.topDivider} />

      <div className={styles.innerFooter}>
        <section className={styles.contentFooter}>
          {/* Esquerda — brand */}
          <div className={styles.brandBlock}>
            <div
              className={styles.containerImg}
              onClick={() => router.push("/")}
            >
              <Image src={LogoHeaderWhite} alt="Logo" priority width={130} />
            </div>
            <p className={styles.tagline}>
              Soluções digitais para vender, operar e receber melhor.
            </p>
            <div className={styles.socialLinks}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="GitHub"
              >
                <GitHub size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Direita — navegação + contato agrupados */}
          <div className={styles.rightBlock}>
            <div className={styles.containerListLinks}>
              <h4 className={styles.colTitle}>Navegação</h4>
              <ul className={styles.listLinks}>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("home")}
                >
                  Início
                </li>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("home")}
                >
                  Sobre Nós
                </li>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("services")}
                >
                  Soluções
                </li>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("portfolio")}
                >
                  Segmentos
                </li>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("blog")}
                >
                  Blog
                </li>
                <li
                  className={styles.listItem}
                  onClick={() => handleScrollToSection("technology")}
                >
                  Tecnologia
                </li>
              </ul>
            </div>

            <section className={styles.contactBlock}>
              <h4 className={styles.colTitle}>Contato</h4>
              <div className={styles.containerContactItem}>
                <h3 className={styles.titleContact}>E-mail</h3>
                <p className={`${styles.contactItem} ${styles.email}`}>
                  support@elasticmind.com
                </p>
              </div>
              <div className={styles.containerContactItem}>
                <h3 className={styles.titleContact}>Telefone</h3>
                <p className={styles.contactItem}>+55 (11) 99045-6840</p>
              </div>
              <div className={styles.containerContactItem}>
                <h3 className={styles.titleContact}>Endereço</h3>
                <p className={styles.contactItem}>
                  Rua da Tecnologia, 123 — SP, Brasil
                </p>
              </div>
            </section>
          </div>
        </section>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Elasticmind. Todos os direitos
            reservados.
          </p>
          <div className={styles.bottomLinks}>
            <span className={styles.bottomLink}>Política de Privacidade</span>
            <span className={styles.bottomDot}>·</span>
            <span className={styles.bottomLink}>Termos de Uso</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
