import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
import { updateArticleSchema } from "@/schemas/updateArticleSchema";
import { logger } from "@/utils/logger";
import { slugify } from "@/utils/slugify";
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

  const { title } = parsed.data;

  let newSlug;

  if (title && title !== existing.title) {
    newSlug = slugify(title);
  }

  const updatedArticle = await articleRepository.update(articleId, {
    ...parsed.data,
    slug: newSlug,
  });

  logger.info("Artigo atualizado por admin", {
    articleId: updatedArticle.id,
    title: updatedArticle.title,
  });

  return NextResponse.json({ article: updatedArticle }, { status: 200 });
}
