import z from "zod";

export const replySchema = z.object({
  body: z.string().min(1, "A resposta não pode estar vazia.").trim(),
});

export type ReplyFormData = z.infer<typeof replySchema>;
