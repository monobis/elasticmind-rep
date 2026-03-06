import { validateAdmin } from "@/lib/validateAdmin";
import { messageRepository } from "@/repositories/message.reporitory";
import { replyRepository } from "@/repositories/reply.repository";
import { replySchema } from "@/schemas/replySchema";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ messageId: string }> },
) {
  await validateAdmin(req);

  const { messageId } = await params;

  const existing = await messageRepository.findById(messageId);

  if (!existing) {
    return NextResponse.json(
      { message: "Mensagem não encontrada." },
      { status: 404 },
    );
  }

  const body = await req.json();

  const parsed = replySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 422 },
    );
  }

  const { body: replyBody } = parsed.data;

  const reply = await replyRepository.create({
    body: replyBody,
    message: { connect: { id: messageId } },
  });

  // ENVIAR POR E-MAIL

  return NextResponse.json({ reply }, { status: 201 });
}
