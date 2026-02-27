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
          <div className={styles.brandBlock}>
            <div
              className={styles.containerImg}
              onClick={() => router.push("/")}
            >
              <Image src={LogoHeaderWhite} alt="Logo" priority width={130} />
            </div>
            <p className={styles.tagline}>
              Thought leaders in Front End digital transformation.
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

          <div className={styles.containerListLinks}>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.listLinks}>
              <li
                className={styles.listItem}
                onClick={() => handleScrollToSection("home")}
              >
                Home
              </li>
              <li
                className={styles.listItem}
                onClick={() => handleScrollToSection("home")}
              >
                About Us
              </li>
              <li
                className={styles.listItem}
                onClick={() => handleScrollToSection("services")}
              >
                Services
              </li>
              <li
                className={styles.listItem}
                onClick={() => handleScrollToSection("portfolio")}
              >
                Features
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
                Community
              </li>
            </ul>
          </div>

          <section className={styles.contactBlock}>
            <h4 className={styles.colTitle}>Contact</h4>
            <div className={styles.containerContactItem}>
              <h3 className={styles.titleContact}>Email</h3>
              <p className={`${styles.contactItem} ${styles.email}`}>
                support@elasticmind.com
              </p>
            </div>
            <div className={styles.containerContactItem}>
              <h3 className={styles.titleContact}>Phone</h3>
              <p className={styles.contactItem}>+55 (11) 99045684</p>
            </div>
            <div className={styles.containerContactItem}>
              <h3 className={styles.titleContact}>Address</h3>
              <p className={styles.contactItem}>123 Tech Street, SP, Brazil</p>
            </div>
          </section>
        </section>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Elasticmind. All rights reserved.
          </p>
          <div className={styles.bottomLinks}>
            <span className={styles.bottomLink}>Privacy Policy</span>
            <span className={styles.bottomDot}>·</span>
            <span className={styles.bottomLink}>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
