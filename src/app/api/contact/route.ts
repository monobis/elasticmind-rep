import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const contact = await prisma.contactInfo.findFirst({
    include: {
      socials: {
        where: { visible: true },
        orderBy: { order: "asc" },
      },
    },
  });

  return NextResponse.json(contact ?? null);
}
