import { ArrowRight } from "react-feather";
import styles from "./styles.module.css";
import React from "react";
import { handleScrollToSection } from "@/utils/scrollUtils";

interface ICardServiceProps {
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number | string }>;
}

export function CardService({ title, description, Icon }: ICardServiceProps) {
  return (
    <article className={styles.container}>
      <div className={styles.iconWrapper}>
        <Icon size={28} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <button
        className={styles.button}
        onClick={() => handleScrollToSection("contact")}
      >
        <span className={styles.buttonText}>Get Started</span>
        <div className={styles.arrowWrapper}>
          <ArrowRight size={16} />
        </div>
      </button>

      <div className={styles.glowAccent} />
    </article>
  );
}
