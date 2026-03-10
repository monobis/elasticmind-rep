import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { updateContactInfoSchema } from "@/schemas/contact-info.schema";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  await validateAdmin(req);

  const contactData = await prisma.contactInfo.findFirst({
    include: { socials: true },
  });

  return NextResponse.json({ contactData }, { status: 200 });
}

export async function PATCH(req: NextRequest) {
  await validateAdmin(req);

  const body = await req.json();

  const parsed = updateContactInfoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const existing = await prisma.contactInfo.findFirst();

  const contactInfo = existing
    ? await prisma.contactInfo.update({
        where: { id: existing.id },
        data: parsed.data,
      })
    : await prisma.contactInfo.create({
        data: parsed.data,
      });

  return NextResponse.json({ contactInfo }, { status: 200 });
}
