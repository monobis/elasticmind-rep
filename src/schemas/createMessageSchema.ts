import z from "zod";

export const createMessageSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório."),
  email: z.string().email("Informe um e-mail válido."),
  phone: z.string().optional().nullable(),
  service: z.string().min(1, "Selecione um assunto."),
  comment: z.string().optional().nullable(),
});
