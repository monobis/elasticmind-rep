import { prisma } from "@/lib/prisma";
import { HomeClient } from "./HomeClient";

export default async function Home() {
  const [articles, total] = await Promise.all([
    prisma.article.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 3,
      select: {
        id: true,
        title: true,
        description: true,
        image: true,
        slug: true,
        createdAt: true,
      },
    }),
    prisma.article.count({ where: { published: true } }),
  ]);

  return (
    <HomeClient
      initialArticles={articles.map((a) => ({
        ...a,
        id: String(a.id),
        createdAt: a.createdAt.toISOString(),
      }))}
      initialTotalPages={Math.ceil(total / 3)}
    />
  );
}
