"use client";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Plus,
  Trash2,
  Save,
  Share2,
  Eye,
  EyeOff,
  AlertTriangle,
  X,
  GitHub,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Twitter,
} from "react-feather";
import Image from "next/image";
import LogoHeaderWhite from "@/../public/logo-header-white.svg";
import { useGet, usePost, usePatch, useDelete } from "@/hooks/use-api";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  email: z.string().email("E-mail inválido.").or(z.literal("")).optional(),
  phone: z
    .string()
    .regex(
      /^[\d\s\+\(\)\-]+$/,
      "Telefone inválido. Use apenas números e símbolos como +, ( ) e -.",
    )
    .or(z.literal(""))
    .optional(),
  address: z
    .string()
    .min(5, "Endereço muito curto.")
    .or(z.literal(""))
    .optional(),
});

const socialSchema = z.object({
  platform: z.enum([
    "GITHUB",
    "LINKEDIN",
    "X",
    "INSTAGRAM",
    "FACEBOOK",
    "YOUTUBE",
    "TIKTOK",
    "WHATSAPP",
  ]),
  url: z.string().url("URL inválida. Ex: https://instagram.com/empresa"),
});

type ContactFormData = z.infer<typeof contactSchema>;
type SocialFormData = z.infer<typeof socialSchema>;
type SocialPlatform = SocialFormData["platform"];

interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
  visible: boolean;
  order: number;
}

interface ContactInfo {
  id: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  socials: SocialLink[];
}

const PLATFORM_OPTIONS: { value: SocialPlatform; label: string }[] = [
  { value: "GITHUB", label: "GitHub" },
  { value: "LINKEDIN", label: "LinkedIn" },
  { value: "X", label: "X (Twitter)" },
  { value: "INSTAGRAM", label: "Instagram" },
  { value: "FACEBOOK", label: "Facebook" },
  { value: "YOUTUBE", label: "YouTube" },
  { value: "TIKTOK", label: "TikTok" },
  { value: "WHATSAPP", label: "WhatsApp" },
];

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  const size = 15;
  switch (platform) {
    case "GITHUB":
      return <GitHub size={size} />;
    case "LINKEDIN":
      return <Linkedin size={size} />;
    case "X":
      return <Twitter size={size} />;
    case "INSTAGRAM":
      return <Instagram size={size} />;
    case "FACEBOOK":
      return <Facebook size={size} />;
    case "YOUTUBE":
      return <Youtube size={size} />;
    default:
      return <Share2 size={size} />;
  }
}

export default function ContactPage() {
  const router = useRouter();

  const {
    data: contactData,
    isLoading,
    refetch,
  } = useGet<ContactInfo>("/api/backoffice/contact");

  const [socials, setSocials] = useState<SocialLink[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const {
    register: registerContact,
    handleSubmit: handleContactSubmit,
    reset: resetContact,
    formState: { errors: contactErrors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { email: "", phone: "", address: "" },
  });

  const {
    register: registerSocial,
    handleSubmit: handleSocialSubmit,
    reset: resetSocial,
    formState: { errors: socialErrors },
  } = useForm<SocialFormData>({
    resolver: zodResolver(socialSchema),
    defaultValues: { platform: "INSTAGRAM", url: "" },
  });

  useEffect(() => {
    if (contactData) {
      resetContact({
        email: contactData.email ?? "",
        phone: contactData.phone ?? "",
        address: contactData.address ?? "",
      });
      setSocials(contactData.socials ?? []);
    }
  }, [contactData, resetContact]);

  const { mutate: saveContact, isPending: isSaving } = usePatch({
    onSuccess: () => {
      toast.success("Informações salvas com sucesso!");
      refetch();
    },
    onError: () => toast.error("Erro ao salvar informações."),
  });

  const { mutate: addSocial, isPending: isAdding } = usePost(
    "/api/backoffice/contact/socials",
    {
      onSuccess: () => {
        toast.success("Rede social adicionada!");
        resetSocial({ platform: "INSTAGRAM", url: "" });
        setShowAddForm(false);
        refetch();
      },
      onError: () => toast.error("Erro ao adicionar rede social."),
    },
  );

  const { mutate: toggleSocial } = usePatch({
    onSuccess: () => refetch(),
    onError: () => toast.error("Erro ao atualizar visibilidade."),
  });

  const { mutate: deleteSocial, isPending: isDeleting } = useDelete();

  function onContactSubmit(data: ContactFormData) {
    saveContact({ url: "/api/backoffice/contact", data });
  }

  function onSocialSubmit(data: SocialFormData) {
    addSocial({ platform: data.platform, url: data.url, visible: true });
  }

  function handleToggleVisibility(social: SocialLink) {
    toggleSocial({
      url: "/api/backoffice/contact/socials/toggle",
      data: { id: social.id, visible: !social.visible },
    });
  }

  function handleDeleteConfirm() {
    deleteSocial(
      { url: `/api/backoffice/contact/socials/${confirmDeleteId}/delete` },
      {
        onSuccess: () => {
          toast.success("Rede social removida.");
          setConfirmDeleteId(null);
          refetch();
        },
        onError: () => toast.error("Erro ao remover rede social."),
      },
    );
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
          <h1 className={styles.title}>Informações de Contato</h1>
          <p className={styles.subtitle}>
            Atualize os dados exibidos no rodapé do site.
          </p>
        </section>

        {isLoading ? (
          <div className={styles.emptyState}>
            <div className={styles.spinner} />
            <p className={styles.emptyText}>Carregando informações...</p>
          </div>
        ) : (
          <div className={styles.content}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <Mail size={16} className={styles.sectionIcon} />
                Dados de Contato
              </h2>

              <div className={styles.fieldGroup}>
                <div className={styles.field}>
                  <label className={styles.label}>E-mail</label>
                  <div
                    className={`${styles.inputWrap} ${contactErrors.email ? styles.inputWrapError : ""}`}
                  >
                    <Mail size={14} className={styles.inputIcon} />
                    <input
                      className={styles.input}
                      type="email"
                      placeholder="contato@empresa.com"
                      {...registerContact("email")}
                    />
                  </div>
                  {contactErrors.email && (
                    <p className={styles.fieldError}>
                      {contactErrors.email.message}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Telefone</label>
                  <div
                    className={`${styles.inputWrap} ${contactErrors.phone ? styles.inputWrapError : ""}`}
                  >
                    <Phone size={14} className={styles.inputIcon} />
                    <input
                      className={styles.input}
                      type="tel"
                      placeholder="+55 (11) 99999-9999"
                      {...registerContact("phone")}
                    />
                  </div>
                  {contactErrors.phone && (
                    <p className={styles.fieldError}>
                      {contactErrors.phone.message}
                    </p>
                  )}
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Endereço</label>
                  <div
                    className={`${styles.inputWrap} ${contactErrors.address ? styles.inputWrapError : ""}`}
                  >
                    <MapPin size={14} className={styles.inputIcon} />
                    <input
                      className={styles.input}
                      type="text"
                      placeholder="Rua da Tecnologia, 123 — SP, Brasil"
                      {...registerContact("address")}
                    />
                  </div>
                  {contactErrors.address && (
                    <p className={styles.fieldError}>
                      {contactErrors.address.message}
                    </p>
                  )}
                </div>
              </div>

              <div className={styles.saveRow}>
                <button
                  className={`${styles.saveButton} ${isSaving ? styles.saveButtonLoading : ""}`}
                  onClick={handleContactSubmit(onContactSubmit)}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <span className={styles.spinnerSmall} />
                  ) : (
                    <>
                      <Save size={14} />
                      <span>Salvar alterações</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>
                  <Share2 size={16} className={styles.sectionIcon} />
                  Redes Sociais
                </h2>
                <button
                  className={`${styles.addButton} ${showAddForm ? styles.addButtonActive : ""}`}
                  onClick={() => {
                    setShowAddForm((v) => !v);
                    resetSocial({ platform: "INSTAGRAM", url: "" });
                  }}
                >
                  {showAddForm ? <X size={14} /> : <Plus size={14} />}
                  <span>{showAddForm ? "Cancelar" : "Adicionar"}</span>
                </button>
              </div>

              {showAddForm && (
                <div className={styles.addForm}>
                  <div className={styles.addFormRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>Plataforma</label>
                      <select
                        className={styles.select}
                        {...registerSocial("platform")}
                      >
                        {PLATFORM_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className={`${styles.field} ${styles.fieldGrow}`}>
                      <label className={styles.label}>URL</label>
                      <input
                        className={`${styles.input} ${socialErrors.url ? styles.inputError : ""}`}
                        type="url"
                        placeholder="https://instagram.com/empresa"
                        {...registerSocial("url")}
                      />
                      {socialErrors.url && (
                        <p className={styles.fieldError}>
                          {socialErrors.url.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={styles.addFormActions}>
                    <button
                      className={`${styles.saveButton} ${isAdding ? styles.saveButtonLoading : ""}`}
                      onClick={handleSocialSubmit(onSocialSubmit)}
                      disabled={isAdding}
                    >
                      {isAdding ? (
                        <span className={styles.spinnerSmall} />
                      ) : (
                        <>
                          <Plus size={14} />
                          <span>Adicionar rede</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {socials.length === 0 && !showAddForm && (
                <div className={styles.emptyInline}>
                  <Share2 size={22} className={styles.emptyIcon} />
                  <p className={styles.emptyText}>
                    Nenhuma rede social cadastrada.
                  </p>
                </div>
              )}

              {socials.length > 0 && (
                <ul className={styles.socialList}>
                  {[...socials]
                    .sort((a, b) => a.order - b.order)
                    .map((social) => (
                      <li key={social.id} className={styles.socialCard}>
                        <div className={styles.socialRow}>
                          <div className={styles.socialInfo}>
                            <div
                              className={`${styles.socialIconWrap} ${!social.visible ? styles.socialIconMuted : ""}`}
                            >
                              <PlatformIcon platform={social.platform} />
                            </div>
                            <div className={styles.socialDetails}>
                              <span className={styles.socialPlatform}>
                                {
                                  PLATFORM_OPTIONS.find(
                                    (o) => o.value === social.platform,
                                  )?.label
                                }
                              </span>
                              <span className={styles.socialUrl}>
                                {social.url}
                              </span>
                            </div>
                          </div>

                          <div className={styles.socialActions}>
                            {!social.visible && (
                              <span className={styles.hiddenBadge}>Oculto</span>
                            )}
                            <button
                              className={styles.iconButton}
                              onClick={() => handleToggleVisibility(social)}
                              title={
                                social.visible ? "Ocultar" : "Tornar visível"
                              }
                            >
                              {social.visible ? (
                                <Eye size={14} />
                              ) : (
                                <EyeOff size={14} />
                              )}
                            </button>
                            <button
                              className={`${styles.iconButton} ${styles.iconButtonDanger} ${confirmDeleteId === social.id ? styles.iconButtonDangerActive : ""}`}
                              onClick={() =>
                                setConfirmDeleteId(
                                  confirmDeleteId === social.id
                                    ? null
                                    : social.id,
                                )
                              }
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {confirmDeleteId === social.id && (
                          <div className={styles.confirmBox}>
                            <AlertTriangle
                              size={14}
                              className={styles.confirmIcon}
                            />
                            <p className={styles.confirmText}>
                              Remover esta rede social do rodapé?
                            </p>
                            <div className={styles.confirmActions}>
                              <button
                                className={styles.cancelButton}
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                <X size={13} />
                                <span>Cancelar</span>
                              </button>
                              <button
                                className={`${styles.confirmDeleteButton} ${isDeleting ? styles.saveButtonLoading : ""}`}
                                onClick={handleDeleteConfirm}
                                disabled={isDeleting}
                              >
                                {isDeleting ? (
                                  <span className={styles.spinnerSmall} />
                                ) : (
                                  <>
                                    <Trash2 size={13} />
                                    <span>Confirmar</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        )}
                      </li>
                    ))}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
