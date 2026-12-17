import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import RateModel from "@/models/activity/rate.model";
import { validate } from "@/utils/validations";
import { AddRateInput, rateSchema } from "@/schemas/activity/rate.schema";
import { getUserInfo } from "@/services/user/user.service";
import { updateDocumentScore } from "@/services/activity/rate.service";

export async function POST(req: NextRequest) {
  try {
    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
    }

    // Parse request body
    const body: AddRateInput = await req.json();

    // Data validation
    const result = validate(rateSchema, {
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

    const { userID, documentID, documentName, score } = result.data;

    // Create or update rate
    const rate = await RateModel.findOneAndUpdate(
      { userID, documentID, documentName },
      { $set: { score } },
      {
        new: true,
        upsert: true,
        runValidators: true,
      },
    );

    // Update document average score
await updateDocumentScore(documentID, documentName);

    return NextResponse.json(
      {
        message: "Thank you for Rating.",
        data: rate,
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
