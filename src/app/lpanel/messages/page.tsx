"use client";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { ArrowLeft, Mail, Trash2, Clock } from "react-feather";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import { useGet, useDelete } from "@/hooks/use-api";
import { useState } from "react";

interface Message {
  id: number;
  service: string;
  comment: string | null;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface MessageData {
  messages: Message[];
  pagination: Pagination;
}

export default function Messages() {
  const router = useRouter();

  const [page, setPage] = useState(1);

  const {
    data: messagesData,
    isLoading,
    refetch,
  } = useGet<MessageData>(`/api/backoffice/messages?page=${page}`);

  const messages = messagesData?.messages ?? [];
  const pagination = messagesData?.pagination;

  const { mutate: deleteMessage } = useDelete<void>();

  function handleDelete(id: number) {
    deleteMessage({ url: `/api/backoffice/messages/${id}` });
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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
            className={styles.backButton}
            onClick={() => router.push("/lpanel/dashboard")}
          >
            <ArrowLeft size={16} />
            <span>Voltar</span>
          </button>
        </header>

        <section className={styles.hero}>
          <span className={styles.eyebrow}>Painel Administrativo</span>
          <h1 className={styles.title}>Mensagens</h1>
          <p className={styles.subtitle}>
            {messages?.length ?? 0} mensagem{messages?.length !== 1 ? "s" : ""}{" "}
            recebida{messages?.length !== 1 ? "s" : ""}
          </p>
        </section>

        <div className={styles.content}>
          {isLoading && (
            <div className={styles.emptyState}>
              <div className={styles.spinner} />
              <p className={styles.emptyText}>Carregando mensagens...</p>
            </div>
          )}

          {!isLoading && messages?.length === 0 && (
            <div className={styles.emptyState}>
              <Mail size={40} className={styles.emptyIcon} />
              <p className={styles.emptyText}>
                Nenhuma mensagem recebida ainda.
              </p>
            </div>
          )}

          {!isLoading && messages && messages.length > 0 && (
            <ul className={styles.list}>
              {messages.map((msg) => (
                <li key={msg.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <span className={styles.badge}>{msg.service}</span>
                    <div className={styles.cardMeta}>
                      <Clock size={13} />
                      <span>{formatDate(msg.createdAt)}</span>
                    </div>
                  </div>

                  <p className={styles.cardComment}>
                    {msg.comment ?? (
                      <span className={styles.noComment}>Sem comentário.</span>
                    )}
                  </p>

                  <div className={styles.cardFooter}>
                    <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(msg.id)}
                    >
                      <Trash2 size={15} />
                      <span>Excluir</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {pagination && pagination.totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                className={styles.pageButton}
                onClick={() => setPage((p) => p - 1)}
                disabled={page === 1}
              >
                Anterior
              </button>
              <span className={styles.pageInfo}>
                {page} / {pagination.totalPages}
              </span>
              <button
                className={styles.pageButton}
                onClick={() => setPage((p) => p + 1)}
                disabled={page === pagination.totalPages}
              >
                Próxima
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
