"use client";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { MessageSquare, FileText, LogOut, ArrowRight } from "react-feather";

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
];

export default function Dashboard() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/lpanel");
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
            <div className={styles.logoMark}>
              <span className={styles.logoIcon}>⟡</span>
            </div>
            <span className={styles.logoText}>elasticmind</span>
          </div>

          <button className={styles.logoutButton} onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sair</span>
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
