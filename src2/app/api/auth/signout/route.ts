import connectToDB from "@/utils/db";
import { cookies } from "next/headers";

export async function GET() {
  try {
    // connect to database -----------------------------------------------------
    connectToDB();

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
