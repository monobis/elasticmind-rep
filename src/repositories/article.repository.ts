import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const articleRepository = {
  findById(id: string) {
    return prisma.article.findUnique({ where: { id } });
  },

  findBySlug(slug: string) {
    return prisma.article.findUnique({ where: { slug } });
  },

  findAll({ page, limit }: { page: number; limit: number }) {
    const skip = (page - 1) * limit;
    return Promise.all([
      prisma.article.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.article.count(),
    ]);
  },

  findAllPublished({ page, limit }: { page: number; limit: number }) {
    const skip = (page - 1) * limit;
    return Promise.all([
      prisma.article.findMany({
        where: { published: true },
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.article.count({ where: { published: true } }),
    ]);
  },

  create(data: Prisma.ArticleCreateInput) {
    return prisma.article.create({ data });
  },

  update(id: string, data: Prisma.ArticleUpdateInput) {
    return prisma.article.update({ where: { id }, data });
  },

  publish(id: string) {
    return prisma.article.update({ where: { id }, data: { published: true } });
  },

  unpublish(id: string) {
    return prisma.article.update({ where: { id }, data: { published: false } });
  },

  delete(id: string) {
    return prisma.article.delete({ where: { id } });
  },
};
