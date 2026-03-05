"use client";
import { useState, FormEvent } from "react";
import styles from "./page.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      setError("Preencha todos os campos.");
      return;
    }
    setError("");
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <main className={styles.container}>
      <div className={styles.background}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={styles.card}>
        <div className={styles.cardInner}>
          <div className={styles.logoArea}>
            <div className={styles.logoMark}>
              <span className={styles.logoIcon}>⟡</span>
            </div>
            <span className={styles.logoText}>elasticmind</span>
          </div>

          <div className={styles.header}>
            <span className={styles.eyebrow}>Área Restrita</span>
            <h1 className={styles.title}>Bem-vindo de volta</h1>
            <p className={styles.subtitle}>Acesse o painel administrativo</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                E-mail
              </label>
              <div className={styles.inputWrapper}>
                <input
                  className={styles.input}
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <div className={styles.inputGlow} />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Senha
              </label>
              <div className={styles.inputWrapper}>
                <input
                  className={styles.input}
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <div className={styles.inputGlow} />
              </div>
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <button
              type="submit"
              className={`${styles.button} ${loading ? styles.buttonLoading : ""}`}
              disabled={loading}
            >
              {loading ? <span className={styles.spinner} /> : "Entrar"}
            </button>
          </form>

          <div className={styles.divider}>
            <span className={styles.dividerLine} />
            <span className={styles.dividerText}>acesso seguro</span>
            <span className={styles.dividerLine} />
          </div>

          <p className={styles.footer}>
            Problemas para acessar?{" "}
            <a href="mailto:suporte@elasticmind.com.br" className={styles.link}>
              Fale com o suporte
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
