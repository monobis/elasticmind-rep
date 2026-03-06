import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import argon2 from "argon2";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { loginSchema } from "@/schemas/loginSchema";
import { adminRepository } from "@/repositories/admin.repository";
import { logger } from "@/utils/logger";

export async function POST(req: Request) {
  const body = await req.json();

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Dados inválidos", errors: parsed.error.format() },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;

  const existing = await adminRepository.findByEmail(email);

  if (!existing) {
    logger.warn("Tentativa de login com e-mail não cadastrado", { email });
    return NextResponse.json(
      {
        message: "Credenciais inválidas",
      },
      {
        status: 422,
      },
    );
  }

  const passwordMatches = await argon2.verify(existing.password, password);

  if (!passwordMatches) {
    logger.warn("Tentativa de login com senha incorreta", {
      adminId: existing.id,
      email,
    });
    return NextResponse.json(
      {
        message: "Credenciais inválidas",
      },
      {
        status: 422,
      },
    );
  }

  const token = jwt.sign(
    { id: existing.id },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
      issuer: "elastic-admin",
      audience: "elastic-admin-users",
      algorithm: "HS256",
    },
  );

  (await cookies()).set({
    name: "auth_token_elastic_admin",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 dias
  });

  logger.info("Login realizado com sucesso", { adminId: existing.id, email });

  return NextResponse.json(
    {
      message: "Login realizado com sucesso",
      userId: existing.id,
    },
    {
      status: 200,
    },
  );
}
