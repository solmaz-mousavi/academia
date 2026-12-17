import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import ReactionModel from "@/models/activity/reaction.model";
import { validate } from "@/utils/validations";
import { AddReactionInput, reactionSchema } from "@/schemas/activity/reaction.schema";
import { getUserInfo } from "@/services/user/user.service";
import mongoose from "mongoose";
import { updateDocumentReaction } from "@/services/activity/reaction.service";

export async function POST(req: NextRequest) {
  try {
    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized. Please login to react." }, { status: 401 });
    }

    // Parse request body
    const body: AddReactionInput = await req.json();

    // Data validation
    const result = validate(reactionSchema, {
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

    await connectToDB();
    const { userID, documentID, documentName, reaction } = result.data;

    // Create or update reaction
    const likeDislike = await ReactionModel.findOneAndUpdate(
      { userID, documentID: new mongoose.Types.ObjectId(documentID) , documentName },
      { $set: { reaction } },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    // Update document average score

await updateDocumentReaction(documentID, documentName );

    return NextResponse.json(
      {
        message: "Thank you for Reacting.",
        data: likeDislike,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Rating error:", error);

    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 },
    );
  }
}
