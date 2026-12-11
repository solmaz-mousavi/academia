import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import CommentModel from "@/models/activity/comment.model";
import { validate } from "@/utils/validations";
import { AddCommentInput, commentSchema } from "@/schemas/activity/comment.schema";
import { getUserInfo } from "@/services/user/user.service";

export async function POST(req: NextRequest) {
  try {
    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
    }

    // Parse request body
    const body: AddCommentInput = await req.json();

    // Data validation
    const result = validate(commentSchema, {
      ...body,
      userID: user._id.toString(),
    });

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Data is not valid.",
          errors: result.errors,
        },
        { status: 422 },
      );
    }

    // Database connection
    await connectToDB();

    // Create comment
    const comment = await CommentModel.create(result.data);

    return NextResponse.json(
      {
        message: "Comment created successfully.",
        data: comment,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create comment error:", error);

    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 },
    );
  }
}
