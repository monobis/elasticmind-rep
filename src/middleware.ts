import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify, type JWTPayload } from "jose";

interface AdminPayload extends JWTPayload {
  id: number;
}

const jwtSecret = process.env.JWT_SECRET as string;
const COOKIE_NAME = "auth_token_elastic_admin";
const LOGIN_PATH = "/lpanel";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const isAdminApiRoute = pathname.startsWith("/api/backoffice");

  const secret = new TextEncoder().encode(jwtSecret);

  // ===============================
  // 1️⃣ LOGIN PAGE (/lpanel)
  // ===============================
  if (pathname === LOGIN_PATH) {
    if (!token) {
      return NextResponse.next();
    }

    try {
      await jwtVerify<AdminPayload>(token, secret, {
        algorithms: ["HS256"],
        issuer: "elastic-admin",
        audience: "elastic-admin-users",
      });

      return NextResponse.redirect(new URL("/lpanel/dashboard", req.url));
    } catch {
      const res = NextResponse.next();
      res.cookies.delete(COOKIE_NAME);
      return res;
    }
  }

  // ===============================
  // 2️⃣ ROTAS DO PAINEL PROTEGIDAS
  // ===============================
  if (pathname.startsWith("/lpanel") && pathname !== LOGIN_PATH) {
    if (!token) {
      return NextResponse.redirect(new URL(LOGIN_PATH, req.url));
    }

    try {
      await jwtVerify<AdminPayload>(token, secret, {
        algorithms: ["HS256"],
        issuer: "elastic-admin",
        audience: "elastic-admin-users",
      });

      return NextResponse.next();
    } catch {
      const res = NextResponse.redirect(new URL(LOGIN_PATH, req.url));
      res.cookies.delete(COOKIE_NAME);
      return res;
    }
  }

  // ===============================
  // 3️⃣ API ADMIN PROTEGIDA
  // ===============================
  if (isAdminApiRoute) {
    if (!token) {
      return NextResponse.json({ message: "Não autorizado" }, { status: 401 });
    }

    try {
      const { payload } = await jwtVerify<AdminPayload>(token, secret, {
        algorithms: ["HS256"],
        issuer: "elastic-admin",
        audience: "elastic-admin-users",
      });

      if (!payload.id) {
        throw new Error("ID ausente no token");
      }

      const headers = new Headers(req.headers);
      headers.set("x-admin-id", String(payload.id));

      return NextResponse.next({
        request: { headers },
      });
    } catch {
      return NextResponse.json(
        { message: "Token inválido ou expirado" },
        { status: 403 },
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/lpanel", "/lpanel/:path*", "/api/backoffice/:path*"],
};
