import { prisma } from "@/lib/prisma";
import { validateAdmin } from "@/lib/validateAdmin";
import { messageRepository } from "@/repositories/message.reporitory";
import { NextResponse, type NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  await validateAdmin(req);

  const { searchParams } = req.nextUrl;
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const limit = 10;
  const skip = (page - 1) * limit;

  const [messages, total] = await messageRepository.findAll({ page, limit });

  return NextResponse.json({
    messages,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}
