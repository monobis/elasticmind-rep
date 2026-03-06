import { articleRepository } from "@/repositories/article.repository";
import { logger } from "@/utils/logger";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const article = await articleRepository.findBySlug(slug);

  if (!article || !article.published) {
    logger.warn("Artigo não encontrado", { slug: slug });
    return NextResponse.json(
      { message: "Artigo não encontrado." },
      { status: 404 },
    );
  }

  return NextResponse.json(article);
}
