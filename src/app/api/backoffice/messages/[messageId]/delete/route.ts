import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { messageRepository } from "@/repositories/message.reporitory";
import { logger } from "@/utils/logger";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ messageId: string }> },
) {
  await validateAdmin(req);

  const { messageId } = await params;

  const existing = await messageRepository.findById(messageId);

  if (!existing) {
    return NextResponse.json(
      { message: "Mensagem não encontrada." },
      { status: 404 },
    );
  }

  await messageRepository.delete(existing.id);
  logger.warn("Mensagem excluída por admin", { messageId: existing.id });

  return NextResponse.json({}, { status: 202 });
}
