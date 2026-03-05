"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import styles from "./page.module.css";
import { usePost } from "@/hooks/use-api";
import { loginSchema } from "@/schemas/loginSchema";

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginResponse {
  token: string;
}

export default function Login() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending, isError } = usePost<LoginResponse>(
    "/api/auth/login",
    {
      onSuccess: () => {
        router.push("/lpanel/dashboard");
      },
    },
  );

  function onSubmit(data: LoginFormData) {
    mutate(data);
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

          <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                E-mail
              </label>
              <div className={styles.inputWrapper}>
                <input
                  className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  autoComplete="email"
                  {...register("email")}
                />
                <div className={styles.inputGlow} />
              </div>
              {errors.email && (
                <p className={styles.error}>{errors.email.message}</p>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Senha
              </label>
              <div className={styles.inputWrapper}>
                <input
                  className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  {...register("password")}
                />
                <div className={styles.inputGlow} />
              </div>
              {errors.password && (
                <p className={styles.error}>{errors.password.message}</p>
              )}
            </div>

            {isError && (
              <p className={styles.error}>
                E-mail ou senha inválidos. Tente novamente.
              </p>
            )}

            <button
              type="submit"
              className={`${styles.button} ${isPending ? styles.buttonLoading : ""}`}
              disabled={isPending}
            >
              {isPending ? <span className={styles.spinner} /> : "Entrar"}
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
