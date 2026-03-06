import { z } from "zod";

export const updateArticleSchema = z.object({
  title: z
    .string()
    .min(3, "Título deve ter pelo menos 3 caracteres")
    .optional(),
  description: z.string().min(10, "Descrição muito curta").optional(),
  content: z.string().min(1, "O conteúdo não pode estar vazio").optional(),
  image: z.string().url("URL da imagem inválida").optional().nullable(),
  slug: z.string().min(3).optional(),
  published: z.boolean().optional(),
});

export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
