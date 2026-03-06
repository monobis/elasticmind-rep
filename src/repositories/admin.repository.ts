import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const adminRepository = {
  findById(id: string) {
    return prisma.admin.findUnique({ where: { id } });
  },

  findByEmail(email: string) {
    return prisma.admin.findUnique({ where: { email } });
  },

  create(data: Prisma.AdminCreateInput) {
    return prisma.admin.create({ data });
  },

  update(id: string, data: Prisma.AdminUpdateInput) {
    return prisma.admin.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.admin.delete({ where: { id } });
  },
};
