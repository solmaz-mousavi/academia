import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";
import { verifyPassword } from "@/utils/auth";
import { validate } from "@/utils/validations";
import { deleteAccountSchema } from "@/schemas/user/deleteAcount.schema";
import UserModel from "@/models/user/user.model";
import CommentModel from "@/models/activity/comment.model";
import ReactionModel from "@/models/activity/reaction.model";
import RateModel from "@/models/activity/rate.model";
import CourseModel from "@/models/course/course.model";
import ArticleModel from "@/models/article/article.model";
import CourseProgressModel from "@/models/course/courseProgress.model";

import { updateDocumentReaction } from "@/services/reaction.service";
import { updateDocumentScore } from "@/services/rate.service";
import { deleteFile } from "@/services/shared/cloudinary.service";

export async function DELETE(req: Request) {
  try {
    await connectToDB();

    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 },
      );
    }

    // Validation
    const body = await req.json();
    const validation = validate(deleteAccountSchema, body);

    if (!validation.success) {
      return NextResponse.json(
        { errors: validation.errors },
        { status: 422 },
      );
    }

    // Get user with password
    const currentUser = await UserModel.findById(user._id);

    if (!currentUser) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 },
      );
    }

    // Verify password
    const isPasswordValid = await verifyPassword(
      validation.data.password,
      currentUser.password,
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          errors: {
            password: ["Password is incorrect."],
          },
        },
        { status: 400 },
      );
    }

    const userID = currentUser._id;

    // Get affected documents before deleting reactions and rates
    const [reactions, rates] = await Promise.all([
      ReactionModel.find({ userID })
        .select("documentID documentName")
        .lean(),

      RateModel.find({ userID })
        .select("documentID documentName")
        .lean(),
    ]);

    // Delete user's reactions and ratings
    await Promise.all([
      ReactionModel.deleteMany({ userID }),
      RateModel.deleteMany({ userID }),
    ]);

    // Anonymize user's comments
    await CommentModel.updateMany(
      { userID },
      { $set: { userID: null } },
    );

    // Keep published content
    await Promise.all([
      CourseModel.updateMany(
        { teacherID: userID },
        { $set: { teacherID: null } },
      ),
      ArticleModel.updateMany(
        { authorID: userID },
        { $set: { authorID: null } },
      ),
    ]);

    // Delete course progress
    await CourseProgressModel.deleteMany({ userID });

    // Recalculate reactions
    const affectedReactions = new Map<string, {
      documentID: string;
      documentName: "COURSE" | "ARTICLE" | "COMMENT";
    }>();

    reactions.forEach((item) => {
      const documentID = item.documentID.toString();
      const key = `${item.documentName}-${documentID}`;

      affectedReactions.set(key, {
        documentID,
        documentName: item.documentName,
      });
    });

    await Promise.all(
      Array.from(affectedReactions.values()).map((item) =>
        updateDocumentReaction(item.documentID, item.documentName),
      ),
    );

    // Recalculate scores
    const affectedRates = new Map<string, {
      documentID: string;
      documentName: "COURSE" | "ARTICLE";
    }>();

    rates.forEach((item) => {
      const documentID = item.documentID.toString();
      const key = `${item.documentName}-${documentID}`;

      affectedRates.set(key, {
        documentID,
        documentName: item.documentName,
      });
    });

    await Promise.all(
      Array.from(affectedRates.values()).map((item) =>
        updateDocumentScore(item.documentID, item.documentName),
      ),
    );

    // Delete user
    await UserModel.findByIdAndDelete(userID);

    // Delete profile image
    if (currentUser.imagePublicID) {
      try {
        await deleteFile(currentUser.imagePublicID, "image");
      } catch (error) {
        console.error("Cloudinary deletion error:", error);
      }
    }

    // Logout
    const response = NextResponse.json(
      { message: "Account deleted successfully." },
      { status: 200 },
    );

    response.cookies.delete("token");

    return response;
  } catch (error) {
    console.error("Delete account error:", error);

    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 },
    );
  }
}
