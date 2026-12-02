import { NextRequest, NextResponse } from "next/server";

import UserModel from "@/models/user";
import { verifyToken } from "@/utils/auth";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // if there is not any token, redirect user to login page
  const token = req.cookies.get("token");
  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // verify token, if it is not valid, redirect to login page
  const tokenPayload = verifyToken(token.value);
  if (typeof tokenPayload !== "object" || !("phone" in tokenPayload)) {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // for admin panel need admin role
  if (pathname.startsWith("/adminpanel")) {
    const user = await UserModel.findOne({ phone: tokenPayload.phone }, "role");
    if (user?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/userpanel/:path*", "/adminpanel/:path*", "/lesson/:path*"],
};
