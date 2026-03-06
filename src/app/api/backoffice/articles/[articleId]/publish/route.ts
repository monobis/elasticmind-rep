import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
import { logger } from "@/utils/logger";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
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

  if (existing.published) {
    await articleRepository.unpublish(existing.id);
    logger.warn("Artigo foi arquivado por admin", { messageId: existing.id });
  }

  await articleRepository.publish(existing.id);
  logger.warn("Artigo foi publicado por admin", { messageId: existing.id });

  return NextResponse.json({}, { status: 204 });
}
