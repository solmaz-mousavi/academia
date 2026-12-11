import { cookies } from "next/headers";

export async function POST() {
  try {
    // delete token from cookies -----------------------------------------------
    (await cookies()).delete("token");
    return Response.json(
      { message: "User logged out successfully" },
      { status: 200 }
    );

  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
