import { validateAdmin } from "@/lib/validateAdmin";
import { articleRepository } from "@/repositories/article.repository";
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
