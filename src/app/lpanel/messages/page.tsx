"use client";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import {
  ArrowLeft,
  Mail,
  Trash2,
  Clock,
  Send,
  X,
  AlertTriangle,
  MessageSquare,
  ChevronDown,
} from "react-feather";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import { useGet, usePost } from "@/hooks/use-api";
import { useState } from "react";
import { toast } from "sonner";

interface Reply {
  id: string;
  body: string;
  createdAt: string;
}

interface Message {
  id: string;
  service: string;
  comment: string | null;
  createdAt: string;
  replies?: Reply[];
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
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [expandedRepliesId, setExpandedRepliesId] = useState<string | null>(
    null,
  );

  const {
    data: messagesData,
    isLoading,
    refetch,
  } = useGet<MessageData>(`/api/backoffice/messages?page=${page}`);

  const messages = messagesData?.messages ?? [];
  const pagination = messagesData?.pagination;

  const { mutate: deleteMessage, isPending: isDeleting } = usePost(
    `/api/backoffice/messages/${confirmDeleteId}/delete`,
    {
      onSuccess: () => {
        toast.success("Mensagem excluída com sucesso!");
        setConfirmDeleteId(null);
        refetch();
      },
      onError: () => toast.error("Erro ao excluir mensagem."),
    },
  );

  const { mutate: sendReply, isPending: isSending } = usePost(
    `/api/backoffice/messages/${replyingId}/reply`,
    {
      onSuccess: () => {
        toast.success("Resposta enviada com sucesso!");
        setReplyingId(null);
        setReplyText("");
        refetch();
      },
      onError: () => toast.error("Erro ao enviar resposta."),
    },
  );

  function handleDeleteConfirm() {
    deleteMessage({});
  }

  function handleReply(id: string) {
    if (replyingId === id) {
      setReplyingId(null);
      setReplyText("");
      return;
    }
    setReplyingId(id);
    setReplyText("");
  }

  function handleSendReply() {
    if (!replyText.trim()) {
      toast.error("A resposta não pode estar vazia.");
      return;
    }
    sendReply({ body: replyText });
  }

  function toggleReplies(id: string) {
    setExpandedRepliesId(expandedRepliesId === id ? null : id);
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
            {pagination?.total ?? 0} mensagem
            {(pagination?.total ?? 0) !== 1 ? "s" : ""} recebida
            {(pagination?.total ?? 0) !== 1 ? "s" : ""}
          </p>
        </section>

        <div className={styles.content}>
          {isLoading && (
            <div className={styles.emptyState}>
              <div className={styles.spinner} />
              <p className={styles.emptyText}>Carregando mensagens...</p>
            </div>
          )}

          {!isLoading && messages.length === 0 && (
            <div className={styles.emptyState}>
              <Mail size={40} className={styles.emptyIcon} />
              <p className={styles.emptyText}>
                Nenhuma mensagem recebida ainda.
              </p>
            </div>
          )}

          {!isLoading && messages.length > 0 && (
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

                  {(msg.replies?.length ?? 0) > 0 && (
                    <div className={styles.repliesSection}>
                      <button
                        className={styles.repliesToggle}
                        onClick={() => toggleReplies(msg.id)}
                      >
                        <MessageSquare size={13} />
                        <span>
                          {msg.replies?.length} resposta
                          {msg.replies?.length !== 1 ? "s" : ""}
                        </span>
                        <ChevronDown
                          size={13}
                          className={`${styles.chevron} ${expandedRepliesId === msg.id ? styles.chevronOpen : ""}`}
                        />
                      </button>

                      {expandedRepliesId === msg.id && (
                        <ul className={styles.repliesList}>
                          {msg.replies?.map((reply) => (
                            <li key={reply.id} className={styles.replyItem}>
                              <div className={styles.replyMeta}>
                                <Clock size={11} />
                                <span>{formatDate(reply.createdAt)}</span>
                              </div>
                              <p className={styles.replyBody}>{reply.body}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {replyingId === msg.id && (
                    <div className={styles.replyForm}>
                      <textarea
                        className={styles.replyTextarea}
                        placeholder="Escreva sua resposta..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        rows={4}
                        autoFocus
                      />
                      <div className={styles.replyActions}>
                        <button
                          className={styles.cancelReplyButton}
                          onClick={() => {
                            setReplyingId(null);
                            setReplyText("");
                          }}
                        >
                          <X size={14} />
                          <span>Cancelar</span>
                        </button>
                        <button
                          className={`${styles.sendButton} ${isSending ? styles.sendButtonLoading : ""}`}
                          onClick={handleSendReply}
                          disabled={isSending}
                        >
                          {isSending ? (
                            <span className={styles.spinnerSmall} />
                          ) : (
                            <>
                              <Send size={14} />
                              <span>Enviar resposta</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {confirmDeleteId === msg.id && (
                    <div className={styles.confirmBox}>
                      <AlertTriangle size={15} className={styles.confirmIcon} />
                      <p className={styles.confirmText}>
                        Tem certeza que deseja excluir esta mensagem?
                      </p>
                      <div className={styles.confirmActions}>
                        <button
                          className={styles.cancelReplyButton}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          <X size={14} />
                          <span>Cancelar</span>
                        </button>
                        <button
                          className={`${styles.confirmDeleteButton} ${isDeleting ? styles.sendButtonLoading : ""}`}
                          onClick={handleDeleteConfirm}
                          disabled={isDeleting}
                        >
                          {isDeleting ? (
                            <span className={styles.spinnerSmall} />
                          ) : (
                            <>
                              <Trash2 size={14} />
                              <span>Confirmar exclusão</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className={styles.cardFooter}>
                    <button
                      className={`${styles.replyButton} ${replyingId === msg.id ? styles.replyButtonActive : ""}`}
                      onClick={() => handleReply(msg.id)}
                    >
                      <Mail size={14} />
                      <span>Responder</span>
                    </button>
                    <button
                      className={`${styles.deleteButton} ${confirmDeleteId === msg.id ? styles.deleteButtonActive : ""}`}
                      onClick={() =>
                        confirmDeleteId === msg.id
                          ? setConfirmDeleteId(null)
                          : setConfirmDeleteId(msg.id)
                      }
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
