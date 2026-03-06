import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const messageRepository = {
  findById(id: string) {
    return prisma.message.findUnique({ where: { id } });
  },

  findAll({ page, limit }: { page: number; limit: number }) {
    const skip = (page - 1) * limit;
    return Promise.all([
      prisma.message.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: { replies: { orderBy: { createdAt: "asc" } } },
      }),
      prisma.message.count(),
    ]);
  },

  create(data: Prisma.MessageCreateInput) {
    return prisma.message.create({ data });
  },

  delete(id: string) {
    return prisma.message.delete({ where: { id } });
  },
};
