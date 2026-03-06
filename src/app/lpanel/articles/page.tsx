"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Upload,
  X,
  ExternalLink,
  AlertTriangle,
} from "react-feather";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import { useGet, usePost, usePatch, useDelete } from "@/hooks/use-api";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import { useDropzone } from "react-dropzone";
import {
  Bold,
  Italic,
  List,
  AlignLeft,
  Hash,
  MessageSquare,
  Minus,
  RotateCcw,
  RotateCw,
} from "react-feather";

interface Article {
  id: string;
  title: string;
  description: string;
  slug: string;
  published: boolean;
  createdAt: string;
  image?: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface ArticleData {
  articles: Article[];
  pagination: Pagination;
}

const articleSchema = z.object({
  title: z.string().min(1, "Título é obrigatório."),
  description: z.string().min(1, "Descrição é obrigatória."),
  slug: z
    .string()
    .min(1, "Slug é obrigatório.")
    .regex(
      /^[a-z0-9-]+$/,
      "Slug deve conter apenas letras minúsculas, números e hífens.",
    ),
  published: z.boolean(),
});

type ArticleFormData = z.infer<typeof articleSchema>;

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function EditorToolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  const tools = [
    {
      icon: Bold,
      action: () => editor.chain().focus().toggleBold().run(),
      active: editor.isActive("bold"),
      title: "Negrito",
    },
    {
      icon: Italic,
      action: () => editor.chain().focus().toggleItalic().run(),
      active: editor.isActive("italic"),
      title: "Itálico",
    },
    {
      icon: Hash,
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      active: editor.isActive("heading", { level: 2 }),
      title: "Título 2",
    },
    {
      icon: Hash,
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      active: editor.isActive("heading", { level: 3 }),
      title: "Título 3",
    },
    {
      icon: List,
      action: () => editor.chain().focus().toggleBulletList().run(),
      active: editor.isActive("bulletList"),
      title: "Lista",
    },
    {
      icon: AlignLeft,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      active: editor.isActive("orderedList"),
      title: "Lista numerada",
    },
    {
      icon: MessageSquare,
      action: () => editor.chain().focus().toggleBlockquote().run(),
      active: editor.isActive("blockquote"),
      title: "Citação",
    },
    {
      icon: Minus,
      action: () => editor.chain().focus().setHorizontalRule().run(),
      active: false,
      title: "Divisor",
    },
    {
      icon: RotateCcw,
      action: () => editor.chain().focus().undo().run(),
      active: false,
      title: "Desfazer",
    },
    {
      icon: RotateCw,
      action: () => editor.chain().focus().redo().run(),
      active: false,
      title: "Refazer",
    },
  ];

  return (
    <div className={styles.toolbar}>
      {tools.map((tool, i) => {
        const Icon = tool.icon;
        return (
          <button
            key={i}
            type="button"
            title={tool.title}
            className={`${styles.toolbarBtn} ${tool.active ? styles.toolbarBtnActive : ""}`}
            onClick={tool.action}
          >
            <Icon size={15} />
          </button>
        );
      })}
    </div>
  );
}

function ImageDropzone({
  value,
  onChange,
}: {
  value: File | null;
  onChange: (file: File | null) => void;
}) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      if (accepted[0]) onChange(accepted[0]);
    },
    [onChange],
  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
    onDropRejected: () =>
      toast.error("Arquivo inválido. Máximo 5MB, somente imagens."),
  });

  if (value) {
    return (
      <div className={styles.imagePreview}>
        <img
          src={URL.createObjectURL(value)}
          alt="Preview"
          className={styles.previewImg}
        />
        <button
          type="button"
          className={styles.removeImage}
          onClick={() => onChange(null)}
        >
          <X size={14} />
          <span>Remover</span>
        </button>
        <span className={styles.imageName}>{value.name}</span>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`${styles.dropzone} ${isDragActive ? styles.dropzoneActive : ""}`}
    >
      <input {...getInputProps()} />
      <Upload size={22} className={styles.dropzoneIcon} />
      {isDragActive ? (
        <p className={styles.dropzoneText}>Solte a imagem aqui...</p>
      ) : (
        <>
          <p className={styles.dropzoneText}>
            Arraste uma imagem ou{" "}
            <span className={styles.dropzoneLink}>clique para selecionar</span>
          </p>
          <p className={styles.dropzoneHint}>PNG, JPG, WebP — máx. 5MB</p>
        </>
      )}
    </div>
  );
}

export default function Articles() {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [page, setPage] = useState(1);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const { data, isLoading, refetch } = useGet<ArticleData>(
    `/api/backoffice/articles?page=${page}`,
  );
  const articles = data?.articles ?? [];
  const pagination = data?.pagination;

  const { mutate: createArticle, isPending: isCreating } = usePost(
    "/api/backoffice/articles",
    {
      onSuccess: () => {
        toast.success("Artigo criado com sucesso!");
        setShowForm(false);
        setImageFile(null);
        reset();
        editor?.commands.clearContent();
        refetch();
      },
      onError: () => toast.error("Erro ao criar artigo."),
    },
  );

  const { mutate: togglePublish } = usePatch({
    onSuccess: () => {
      toast.success("Status atualizado.");
      refetch();
    },
    onError: () => toast.error("Erro ao atualizar status."),
  });

  const { mutate: deleteArticle, isPending: isDeleting } = useDelete();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    defaultValues: { published: false },
  });

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "Escreva o conteúdo do artigo..." }),
      CharacterCount,
    ],
    editorProps: { attributes: { class: styles.editorArea } },
  });

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setValue("title", e.target.value);
    setValue("slug", slugify(e.target.value));
  }

  function handleDeleteConfirm() {
    deleteArticle(
      { url: `/api/backoffice/articles/${confirmDeleteId}/delete` },
      {
        onSuccess: () => {
          toast.success("Artigo excluído com sucesso!");
          setConfirmDeleteId(null);
          refetch();
        },
        onError: () => toast.error("Erro ao excluir artigo."),
      },
    );
  }

  function onSubmit(data: ArticleFormData) {
    const content = editor?.getHTML() ?? "";
    if (!content || content === "<p></p>") {
      toast.error("O conteúdo do artigo não pode estar vazio.");
      return;
    }
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("slug", data.slug);
    formData.append("published", String(data.published));
    formData.append("content", content);
    if (imageFile) formData.append("image", imageFile);
    createArticle(formData);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
    setImageFile(null);
    reset();
    editor?.commands.clearContent();
  }

  function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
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
          <div className={styles.heroRow}>
            <div>
              <h1 className={styles.title}>Artigos</h1>
              <p className={styles.subtitle}>
                {pagination?.total ?? 0} artigo
                {(pagination?.total ?? 0) !== 1 ? "s" : ""} cadastrado
                {(pagination?.total ?? 0) !== 1 ? "s" : ""}
              </p>
            </div>
            {!showForm && (
              <button
                className={styles.newButton}
                onClick={() => setShowForm(true)}
              >
                <Plus size={16} />
                <span>Novo artigo</span>
              </button>
            )}
          </div>
        </section>

        {showForm && (
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>
              {editingId ? "Editar artigo" : "Novo artigo"}
            </h2>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className={styles.label}>Título</label>
                  <input
                    className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
                    placeholder="Título do artigo"
                    {...register("title")}
                    onChange={handleTitleChange}
                  />
                  {errors.title && (
                    <p className={styles.error}>{errors.title.message}</p>
                  )}
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Slug</label>
                  <input
                    className={`${styles.input} ${errors.slug ? styles.inputError : ""}`}
                    placeholder="url-do-artigo"
                    {...register("slug")}
                  />
                  {errors.slug && (
                    <p className={styles.error}>{errors.slug.message}</p>
                  )}
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Descrição</label>
                <textarea
                  className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
                  placeholder="Breve descrição do artigo..."
                  rows={3}
                  {...register("description")}
                />
                {errors.description && (
                  <p className={styles.error}>{errors.description.message}</p>
                )}
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Imagem de capa</label>
                <ImageDropzone value={imageFile} onChange={setImageFile} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Conteúdo</label>
                <div className={styles.editorWrapper}>
                  <EditorToolbar editor={editor} />
                  <EditorContent editor={editor} />
                  {editor && (
                    <div className={styles.charCount}>
                      {editor.storage.characterCount.characters()} caracteres
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.publishRow}>
                <label className={styles.toggleLabel}>
                  <input
                    type="checkbox"
                    className={styles.toggleInput}
                    {...register("published")}
                  />
                  <span className={styles.toggleTrack}>
                    <span className={styles.toggleThumb} />
                  </span>
                  <span className={styles.toggleText}>
                    Publicar imediatamente
                  </span>
                </label>
              </div>
              <div className={styles.formActions}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={handleCancel}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className={`${styles.submitButton} ${isCreating ? styles.submitLoading : ""}`}
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <span className={styles.spinner} />
                  ) : (
                    "Salvar artigo"
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className={styles.content}>
          {isLoading && (
            <div className={styles.emptyState}>
              <div className={styles.spinner} />
              <p className={styles.emptyText}>Carregando artigos...</p>
            </div>
          )}

          {!isLoading && articles.length === 0 && !showForm && (
            <div className={styles.emptyState}>
              <Edit2 size={40} className={styles.emptyIcon} />
              <p className={styles.emptyText}>Nenhum artigo criado ainda.</p>
            </div>
          )}

          {!isLoading && articles.length > 0 && (
            <ul className={styles.list}>
              {articles.map((article) => (
                <li key={article.id} className={styles.card}>
                  <div className={styles.cardMain}>
                    {article.image && (
                      <div className={styles.cardThumb}>
                        <img src={article.image} alt={article.title} />
                      </div>
                    )}

                    <div className={styles.cardBody}>
                      <div className={styles.cardHeader}>
                        <span
                          className={`${styles.statusBadge} ${article.published ? styles.statusPublished : styles.statusDraft}`}
                        >
                          {article.published ? "Publicado" : "Rascunho"}
                        </span>
                        <span className={styles.cardDate}>
                          {formatDate(article.createdAt)}
                        </span>
                      </div>
                      <h3 className={styles.cardTitle}>{article.title}</h3>
                      <p className={styles.cardDescription}>
                        {article.description}
                      </p>
                      <p className={styles.cardSlug}>/{article.slug}</p>
                    </div>
                  </div>

                  {confirmDeleteId === article.id && (
                    <div className={styles.confirmBox}>
                      <AlertTriangle size={15} className={styles.confirmIcon} />
                      <p className={styles.confirmText}>
                        Tem certeza que deseja excluir este artigo?
                      </p>
                      <div className={styles.confirmActions}>
                        <button
                          className={styles.cancelReplyButton}
                          onClick={() => setConfirmDeleteId(null)}
                        >
                          <X size={14} /> <span>Cancelar</span>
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
                              <span>Confirmar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className={styles.cardFooter}>
                    <button
                      className={styles.viewButton}
                      onClick={() => router.push(`/articles/${article.slug}`)}
                    >
                      <ExternalLink size={14} /> <span>Ver artigo</span>
                    </button>
                    <div className={styles.cardFooterRight}>
                      <button
                        className={styles.actionButton}
                        onClick={() =>
                          togglePublish({
                            url: `/api/backoffice/articles/${article.id}/publish`,
                            data: { published: !article.published },
                          })
                        }
                      >
                        {article.published ? (
                          <EyeOff size={14} />
                        ) : (
                          <Eye size={14} />
                        )}
                        <span>
                          {article.published ? "Despublicar" : "Publicar"}
                        </span>
                      </button>
                      <button
                        className={styles.deleteButton}
                        onClick={() => setConfirmDeleteId(article.id)}
                      >
                        <Trash2 size={14} /> <span>Excluir</span>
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
