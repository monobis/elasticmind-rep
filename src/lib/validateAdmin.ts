import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function validateAdmin(req: NextRequest) {
  const adminIdHeader = req.headers.get("x-admin-id");

  if (!adminIdHeader) {
    return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  }

  const admin = await prisma.admin.findUnique({ where: { id: adminIdHeader } });

  if (!admin) {
    return NextResponse.json(
      { error: "Administrador não encontrado" },
      { status: 404 },
    );
  }

  return { adminId: adminIdHeader };
}
