"use client";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import styles from "./styles.module.css";
import {
  GitHub,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
  Share2,
} from "react-feather";
import { useRouter } from "next/navigation";
import { useGet } from "@/hooks/use-api";
import type { SocialPlatform } from "@prisma/client";

interface Social {
  id: string;
  platform: SocialPlatform;
  url: string;
}

interface ContactInfo {
  email: string | null;
  phone: string | null;
  address: string | null;
  socials: Social[];
}

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const size = 20;
  switch (platform) {
    case "GITHUB":
      return <GitHub size={size} />;
    case "LINKEDIN":
      return <Linkedin size={size} />;
    case "X":
      return <Twitter size={size} />;
    case "INSTAGRAM":
      return <Instagram size={size} />;
    case "FACEBOOK":
      return <Facebook size={size} />;
    case "YOUTUBE":
      return <Youtube size={size} />;
    default:
      return <Share2 size={size} />;
  }
}

export function Footer() {
  const router = useRouter();
  const { data: contact } = useGet<ContactInfo>("/api/contact");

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
              Soluções digitais para vender, operar e receber melhor.
            </p>

            {contact?.socials && contact.socials.length > 0 && (
              <div className={styles.socialLinks}>
                {contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialIcon}
                    aria-label={social.platform}
                  >
                    <SocialIcon platform={social.platform} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className={styles.rightBlock}>
            <div className={styles.containerListLinks}>
              <h4 className={styles.colTitle}>Navegação</h4>
              <ul className={styles.listLinks}>
                <li className={styles.listItem} data-section="home">
                  Início
                </li>
                <li className={styles.listItem} data-section="home">
                  Sobre Nós
                </li>
                <li className={styles.listItem} data-section="services">
                  Soluções
                </li>
                <li className={styles.listItem} data-section="portfolio">
                  Segmentos
                </li>
                <li className={styles.listItem} data-section="blog">
                  Blog
                </li>
                <li className={styles.listItem} data-section="technology">
                  Tecnologia
                </li>
              </ul>
            </div>

            <section className={styles.contactBlock}>
              <h4 className={styles.colTitle}>Contato</h4>
              {contact?.email && (
                <div className={styles.containerContactItem}>
                  <h3 className={styles.titleContact}>E-mail</h3>
                  <p className={`${styles.contactItem} ${styles.email}`}>
                    {contact.email}
                  </p>
                </div>
              )}
              {contact?.phone && (
                <div className={styles.containerContactItem}>
                  <h3 className={styles.titleContact}>Telefone</h3>
                  <p className={styles.contactItem}>{contact.phone}</p>
                </div>
              )}
              {contact?.address && (
                <div className={styles.containerContactItem}>
                  <h3 className={styles.titleContact}>Endereço</h3>
                  <p className={styles.contactItem}>{contact.address}</p>
                </div>
              )}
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
