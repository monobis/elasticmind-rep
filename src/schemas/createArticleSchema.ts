import { z } from "zod";

export const createArticleSchema = z.object({
  title: z.string().min(3, "Título deve ter pelo menos 3 caracteres"),
  description: z.string().min(10, "Descrição muito curta"),
  content: z.string().min(1, "O conteúdo não pode estar vazio"),
  image: z.url("URL da imagem inválida").nullable(),
  published: z.boolean(),
});

export type UpdateArticleInput = z.infer<typeof createArticleSchema>;
