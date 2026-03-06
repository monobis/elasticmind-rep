import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const replyRepository = {
  findById(id: string) {
    return prisma.reply.findUnique({ where: { id } });
  },

  findAllByMessageId(messageId: string) {
    return prisma.reply.findMany({
      where: { messageId },
      orderBy: { createdAt: "asc" },
    });
  },

  create(data: Prisma.ReplyCreateInput) {
    return prisma.reply.create({ data });
  },

  delete(id: string) {
    return prisma.reply.delete({ where: { id } });
  },
};
