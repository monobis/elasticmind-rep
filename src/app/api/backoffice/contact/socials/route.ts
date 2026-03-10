import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { createSocialLinkSchema } from "@/schemas/contact-info.schema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await validateAdmin(req);

  const body = await req.json();

  const parsed = createSocialLinkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  let contactInfo = await prisma.contactInfo.findFirst();

  if (!contactInfo) {
    contactInfo = await prisma.contactInfo.create({ data: {} });
  }

  const lastSocial = await prisma.socialLink.findFirst({
    where: { contactInfoId: contactInfo.id },
    orderBy: { order: "desc" },
  });

  const nextOrder = lastSocial ? lastSocial.order + 1 : 0;

  const social = await prisma.socialLink.create({
    data: {
      ...parsed.data,
      order: nextOrder,
      contactInfoId: contactInfo.id,
    },
  });

  return NextResponse.json({ social }, { status: 201 });
}
