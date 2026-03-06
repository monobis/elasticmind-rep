import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
import { logger } from "@/utils/logger";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ articleId: string }> },
) {
  await validateAdmin(req);

  const { articleId } = await params;

  const existing = await articleRepository.findById(articleId);

  if (!existing) {
    return NextResponse.json(
      { message: "Artigo não encontrado." },
      { status: 404 },
    );
  }

  await articleRepository.delete(existing.id);
  logger.warn("Artigo excluído por admin", { messageId: existing.id });

  return NextResponse.json({ message: "success" }, { status: 200 });
}
