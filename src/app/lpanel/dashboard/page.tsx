"use client";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import {
  MessageSquare,
  FileText,
  LogOut,
  ArrowRight,
  Share2,
} from "react-feather";
import { usePost } from "@/hooks/use-api";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";

const menuItems = [
  {
    icon: MessageSquare,
    label: "Mensagens",
    description: "Visualize e gerencie os contatos recebidos",
    href: "/lpanel/messages",
    accent: "rose",
  },
  {
    icon: FileText,
    label: "Artigos",
    description: "Crie e edite os posts do blog",
    href: "/lpanel/articles",
    accent: "violet",
  },
  {
    icon: Share2,
    label: "Informações de Contato",
    description: "Atualize os dados exibidos no rodapé do site",
    href: "/lpanel/contact",
    accent: "rose",
  },
];

export default function Dashboard() {
  const router = useRouter();

  const { mutate: logout, isPending: isLoggingOut } = usePost(
    "/api/auth/logout",
    {
      onSuccess: () => {
        router.push("/lpanel");
      },
    },
  );

  function handleLogout() {
    logout({});
  }

  return (
    <main className={styles.container}>
      <div className={styles.background}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={styles.wrapper}>
        <header className={styles.header}>
          <div className={styles.logoArea}>
            <Image
              src={LogoHeaderWhite}
              alt="Elasticmind"
              className={styles.logo}
              priority
            />
          </div>

          <button
            className={styles.logoutButton}
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut size={16} />
            <span>{isLoggingOut ? "Saindo..." : "Sair"}</span>
          </button>
        </header>

        <section className={styles.hero}>
          <span className={styles.eyebrow}>Painel Administrativo</span>
          <h1 className={styles.title}>O que vamos fazer hoje?</h1>
          <p className={styles.subtitle}>
            Gerencie o conteúdo e as mensagens da Elasticmind.
          </p>
        </section>

        <div className={styles.grid}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                className={`${styles.card} ${styles[`card_${item.accent}`]}`}
                onClick={() => router.push(item.href)}
              >
                <div className={styles.cardTop}>
                  <div
                    className={`${styles.iconWrap} ${styles[`icon_${item.accent}`]}`}
                  >
                    <Icon size={22} />
                  </div>
                  <ArrowRight size={18} className={styles.arrow} />
                </div>
                <h2 className={styles.cardTitle}>{item.label}</h2>
                <p className={styles.cardDescription}>{item.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
