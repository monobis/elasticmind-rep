import { validateAdmin } from "@/lib/validateAdmin";
import { CloudinaryStorage } from "@/services/cloudinary-storage";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  await validateAdmin(req);

  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json(
      { message: "Nenhuma imagem foi recebida" },
      { status: 400 },
    );
  }

  const storage = new CloudinaryStorage();

  const url = await storage.upload(file, "articles");

  return NextResponse.json({ url });
}
