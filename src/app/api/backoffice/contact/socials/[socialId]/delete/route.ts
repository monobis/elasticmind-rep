import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ socialId: string }> },
) {
  await validateAdmin(req);

  const { socialId } = await params;

  const social = await prisma.socialLink.findUnique({
    where: { id: socialId },
  });

  if (!social) {
    return NextResponse.json(
      { message: "Rede social não encontrada" },
      { status: 404 },
    );
  }

  await prisma.socialLink.delete({ where: { id: socialId } });

  return NextResponse.json(
    { message: "Rede social removida" },
    { status: 200 },
  );
}
