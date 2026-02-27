"use client";

import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import styles from "./style.module.css";
import { handleScrollToSection } from "@/utils/scrollUtils";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogoClick() {
    router.push("/");
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  function handleItemClick(section: string) {
    handleScrollToSection(section);
    setMenuOpen(false);
  }

  return (
    <header className={styles.containerHeader}>
      <section className={styles.leftContent}>
        <div className={styles.containerImg} onClick={handleLogoClick}>
          <Image src={LogoHeaderWhite} alt="Logo" priority width={125} />
        </div>

        <nav
          className={`${styles.containerListLinks} ${
            menuOpen ? styles.active : ""
          }`}
        >
          <ul className={styles.listLinks}>
            {[
              { label: "For Clients", section: "clients" },
              { label: "Services", section: "services" },
              { label: "Portfolio", section: "portfolio" },
              { label: "Careers", section: "careers" },
              { label: "Blog", section: "blog" },
            ].map(({ label, section }) => (
              <li
                key={section}
                className={styles.listItem}
                onClick={() => handleItemClick(section)}
              >
                {label}
              </li>
            ))}
          </ul>

          <button
            className={styles.buttonMobile}
            onClick={() => handleItemClick("contact")}
          >
            Get in touch
          </button>
        </nav>
      </section>

      <button
        className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <section className={styles.rightContent}>
        <button
          className={styles.button}
          onClick={() => handleItemClick("contact")}
        >
          Get in touch
        </button>
      </section>
    </header>
  );
}
