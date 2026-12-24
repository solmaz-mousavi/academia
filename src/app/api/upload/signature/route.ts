import { NextRequest, NextResponse } from "next/server";
import { getUserInfo } from "@/services/user/user.service";
import { generateUploadSignature } from "@/services/shared/cloudinary.service";
import { UploadFolder } from "@/types/form/upload.type";

const allowedFolders = [
  "academia/courses/thumbnails",
  "academia/courses/lessons",
  "academia/articles/images",
  "academia/tickets/attachments",
];

export async function POST(req: NextRequest) {
  try {
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { folder } = await req.json();

    let uploadFolder: UploadFolder;

    const isOwnProfileFolder =
      folder === `academia/users/profiles/${user._id}`;

    if (isOwnProfileFolder) {
      uploadFolder = folder;
    } else if (
      allowedFolders.includes(folder) &&
      ["ADMIN", "TEACHER"].includes(user.role)
    ) {
      uploadFolder = folder;
    } else {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const signature = generateUploadSignature(uploadFolder);

    return NextResponse.json(signature);
  } catch (error) {
    console.error("Upload signature error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}