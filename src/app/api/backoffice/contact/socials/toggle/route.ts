import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { toggleSocialLinkSchema } from "@/schemas/contact-info.schema";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req: NextRequest) {
  await validateAdmin(req);

  const body = await req.json();

  const parsed = toggleSocialLinkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const social = await prisma.socialLink.findUnique({
    where: { id: parsed.data.id },
  });

  if (!social) {
    return NextResponse.json(
      { message: "Rede social não encontrada" },
      { status: 404 },
    );
  }

  const updated = await prisma.socialLink.update({
    where: { id: parsed.data.id },
    data: { visible: parsed.data.visible },
  });

  return NextResponse.json({ social: updated }, { status: 200 });
}
