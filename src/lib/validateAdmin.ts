import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export class HttpError extends Error {
  constructor(
    public message: string,
    public status: number,
  ) {
    super(message);
  }
}

export async function validateAdmin(
  req: NextRequest,
): Promise<{ adminId: string }> {
  const adminIdHeader = req.headers.get("x-admin-id");

  if (!adminIdHeader) {
    throw new HttpError("Não autorizado", 401);
  }

  const admin = await prisma.admin.findUnique({ where: { id: adminIdHeader } });

  if (!admin) {
    throw new HttpError("Administrador não encontrado", 404);
  }

  return { adminId: adminIdHeader };
}
