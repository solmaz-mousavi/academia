import { NextRequest, NextResponse } from "next/server";
import UserModel from "@/models/user/user.model";
import { verifyToken } from "@/utils/auth";
import connectToDB from "./utils/db";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Check authentication
  const token = req.cookies.get("token")?.value;

  // if there is not any token, redirect user to home page
  if (!token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Verify token
  const tokenPayload = verifyToken(token);

  // if it is not valid, redirect to login page
  if (!tokenPayload || typeof tokenPayload.userId !== "string") {
    return NextResponse.redirect(new URL("/signin", req.url));
  }

  // Check admin access
  if (pathname.startsWith("/adminpanel")) {
    await connectToDB();
    const user = await UserModel.findById(tokenPayload.userId)
      .select("role")
      .lean();

    if (user?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/userpanel/:path*", "/adminpanel/:path*", "/lesson/:path*"],
};
