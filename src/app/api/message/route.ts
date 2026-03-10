import { messageRepository } from "@/repositories/message.reporitory";
import { createMessageSchema } from "@/schemas/createMessageSchema";
import { logger } from "@/utils/logger";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const parsed = createMessageSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const message = await messageRepository.create(parsed.data);
  logger.info("Nova mensagem recebida", { email: parsed.data.email });

  // Enviar mensagem para o e-mail da empresa, vou fazer dps

  return NextResponse.json(message, { status: 201 });
}
