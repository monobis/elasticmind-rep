import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
import { createArticleSchema } from "@/schemas/createArticleSchema";
import { logger } from "@/utils/logger";
import { slugify } from "@/utils/slugify";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  await validateAdmin(req);

  const { searchParams } = req.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = 10;

  const [articles, total] = await articleRepository.findAll({ page, limit });

  return NextResponse.json({
    articles,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function POST(req: NextRequest) {
  await validateAdmin(req);

  const body = await req.json();

  const parsed = createArticleSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const { title } = parsed.data;

  const slug = slugify(title);

  const createdArticle = await articleRepository.create({
    ...parsed.data,
    slug,
  });

  logger.info("Artigo criado por admin", {
    articleId: createdArticle.id,
    title: createdArticle.title,
  });

  return NextResponse.json({ article: createArticleSchema }, { status: 201 });
}
