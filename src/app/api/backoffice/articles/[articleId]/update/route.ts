import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
import { updateArticleSchema } from "@/schemas/createArticleSchema";
import { logger } from "@/utils/logger";
import { NextResponse, type NextRequest } from "next/server";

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

  const body = await req.json();

  const parsed = updateArticleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const { slug } = parsed.data;

  if (slug && slug !== existing.slug) {
    const slugExists = await articleRepository.findBySlug(slug);
    if (slugExists) {
      return NextResponse.json(
        { message: "Este slug já está em uso por outro artigo." },
        { status: 409 },
      );
    }
  }

  const updatedArticle = await articleRepository.update(articleId, parsed.data);

  logger.info("Artigo atualizado por admin", {
    articleId: updatedArticle.id,
    title: updatedArticle.title,
  });

  return NextResponse.json(updatedArticle, { status: 200 });
}
