import connectToDB from "@/utils/db";
import { NextRequest } from "next/server";
import SubscribeModel from "@/models/subscribe.model";
import { subscribeSchema } from "@/schemas/subscribe.schema";
import { validate } from "@/utils/validations";

export async function GET() {
  try {
    // connect to database -------------------------------------------------
    await connectToDB();

    // get all category info -----------------------------------------------
    const subscribes = await SubscribeModel.find({}).lean();
    return Response.json({ data: subscribes }, { status: 200 });
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // data validation -----------------------------------------------------
    const result = validate(subscribeSchema, body);
    if (!result.success) {
      return Response.json(
        { message: "Data is not valid.", errors: result.errors },
        { status: 422 },
      );
    }

    const { email } = result.data;

    // connect to database -------------------------------------------------
    await connectToDB();

    await SubscribeModel.updateOne(
      { email },
      { $setOnInsert: { email } },
      { upsert: true },
    );

    return Response.json(
      { message: "email subscribed successfully" },
      { status: 201 },
    );
  } catch {
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
