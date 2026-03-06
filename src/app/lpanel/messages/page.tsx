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
  User,
  Phone,
} from "react-feather";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import { useDelete, useGet, usePost } from "@/hooks/use-api";
import { useState } from "react";
import { toast } from "sonner";

interface Reply {
  id: string;
  body: string;
  createdAt: string;
}

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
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

  const { mutate: deleteMessage, isPending: isDeleting } = useDelete();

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
    deleteMessage(
      {
        url: `/api/backoffice/messages/${confirmDeleteId}/delete`,
      },
      {
        onSuccess: () => {
          toast.success("Mensagem excluída com sucesso!");
          setConfirmDeleteId(null);
          refetch();
        },
        onError: () => toast.error("Erro ao excluir mensagem."),
      },
    );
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

  function formatWhatsAppUrl(phone: string) {
    const digits = phone.replace(/\D/g, "");
    const number = digits.startsWith("55") ? digits : `55${digits}`;
    return `https://wa.me/${number}`;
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

                  <div className={styles.leadInfo}>
                    <div className={styles.leadRow}>
                      <User size={13} className={styles.leadIcon} />
                      <span className={styles.leadName}>{msg.name}</span>
                    </div>
                    <div className={styles.leadRow}>
                      <Mail size={13} className={styles.leadIcon} />
                      <span className={styles.leadText}>{msg.email}</span>
                    </div>
                    {msg.phone && (
                      <div className={styles.leadRow}>
                        <Phone size={13} className={styles.leadIcon} />
                        <span className={styles.leadText}>{msg.phone}</span>
                      </div>
                    )}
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
                    <div className={styles.cardFooterLeft}>
                      {msg.phone && (
                        <a
                          href={formatWhatsAppUrl(msg.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.whatsappButton}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                          >
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>

                    <div className={styles.cardFooterRight}>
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
