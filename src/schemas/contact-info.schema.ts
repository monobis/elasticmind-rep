import { z } from "zod";

const socialPlatformEnum = z.enum([
  "GITHUB",
  "LINKEDIN",
  "X",
  "INSTAGRAM",
  "FACEBOOK",
  "YOUTUBE",
  "TIKTOK",
  "WHATSAPP",
]);

export const updateContactInfoSchema = z.object({
  email: z.email("E-mail inválido").nullable(),
  phone: z
    .string()
    .regex(/^[\d\s\+\(\)\-]+$/, "Telefone inválido")
    .nullable(),
  address: z.string().min(5, "Endereço muito curto").nullable(),
});

export const createSocialLinkSchema = z.object({
  platform: socialPlatformEnum,
  url: z.url("URL inválida"),
  visible: z.boolean().default(true),
  order: z.number().int().nonnegative().default(0),
});

export const toggleSocialLinkSchema = z.object({
  id: z.uuid("ID inválido"),
  visible: z.boolean(),
});

export type SocialPlatform = z.infer<typeof socialPlatformEnum>;
export type UpdateContactInfoInput = z.infer<typeof updateContactInfoSchema>;
export type CreateSocialLinkInput = z.infer<typeof createSocialLinkSchema>;
export type ToggleSocialLinkInput = z.infer<typeof toggleSocialLinkSchema>;
