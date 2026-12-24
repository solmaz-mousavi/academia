import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import UserModel from "@/models/user/user.model";
import { getUserInfo } from "@/services/user/user.service";
import { deleteFile } from "@/services/shared/cloudinary.service";
import { validate } from "@/utils/validations";
import { uploadProfileSchema } from "@/schemas/user/updateProfile.schema";


export async function PATCH(req: NextRequest) {
  try {
    await connectToDB();

    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validation = validate(uploadProfileSchema, body);

    if (!validation.success) {
      return NextResponse.json({ errors: validation.errors }, { status: 422 });
    }

    const { image } = validation.data;

    const currentUser = await UserModel.findById(user._id);

    if (!currentUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const expectedPrefix = `academia/users/profiles/${user._id}/`;

    if (image && !image.public_id.startsWith(expectedPrefix)) {
      return NextResponse.json(
        { message: "Invalid profile image" },
        { status: 400 },
      );
    }

    const oldImagePublicID = currentUser.imagePublicID;

    if (image) {
      currentUser.image = image.secure_url;
      currentUser.imagePublicID = image.public_id;
    } else if (image === null) {
      currentUser.image = "";
      currentUser.imagePublicID = "";
    }

    await currentUser.save();

    const newImagePublicID = currentUser.imagePublicID;

    if (oldImagePublicID && oldImagePublicID !== newImagePublicID) {
      try {
        await deleteFile(oldImagePublicID, "image");
      } catch (error) {
        console.error("Cloudinary image deletion error:", error);
      }
    }

    if (image && oldImagePublicID && oldImagePublicID !== image.public_id) {
      await deleteFile(oldImagePublicID, "image");
    }

    return NextResponse.json(
      { message: "Profile updated successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update profile error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
