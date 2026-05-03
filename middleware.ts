import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  const isAuthPage =
    req.nextUrl.pathname.startsWith("/login") ||
    req.nextUrl.pathname.startsWith("/register");

  const isDashboard =
    req.nextUrl.pathname.startsWith("/dashboard");

  // 🔐 If no token and trying to access dashboard → redirect login
  if (isDashboard && !token) {
    return NextResponse.redirect(
      new URL("/login", req.url)
    );
  }

  // 🔐 If logged in and trying to access login/register → redirect dashboard
  if (isAuthPage && token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET as string);

      return NextResponse.redirect(
        new URL("/dashboard", req.url)
      );
    } catch {
      return NextResponse.next();
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register"],
};