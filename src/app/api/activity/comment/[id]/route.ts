import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";

import CommentModel from "@/models/activity/comment.model";
import ReactionModel from "@/models/activity/reaction.model";

type Props = {
  params: Promise<{ id: string }>;
};

export async function DELETE(req: NextRequest, { params }: Props) {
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
    
    // Get comment ID
    const { id } = await params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return NextResponse.json(
            { message: "Invalid comment ID." },
            { status: 400 },
        );
    }
    
    console.log("1", id)
    // Find user's comment
    const comment = await CommentModel.findOne({
      _id: new mongoose.Types.ObjectId(id),
      userID: user._id,
    });

    console.log(comment, id, user._id);

    if (!comment) {
      return NextResponse.json(
        { message: "Comment not found." },
        { status: 404 },
      );
    }

    // Delete comment reactions
    await ReactionModel.deleteMany({
      documentID: id,
      documentName: "COMMENT",
    });

    // Delete comment
    await CommentModel.findByIdAndDelete(id);

    return NextResponse.json(
      { message: "Comment deleted successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Delete comment error:", error);

    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 },
    );
  }
}