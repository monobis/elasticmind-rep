import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { logger } from "@/utils/logger";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ messageId: string }> },
) {
  await validateAdmin(req);

  const { messageId } = await params;

  const existing = await prisma.message.findUnique({
    where: { id: messageId },
  });

  if (!existing) {
    return NextResponse.json(
      { message: "Mensagem não encontrada." },
      { status: 404 },
    );
  }

  await prisma.message.delete({ where: { id: existing.id } });
  logger.warn("Mensagem excluída por admin", { messageId: existing.id });

  return NextResponse.json({}, { status: 202 });
}
