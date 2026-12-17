import { NextRequest, NextResponse } from "next/server";
import { MessageModel, TicketModel } from "@/models";
import { addTicketSchema } from "@/schemas";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";
import { validate } from "@/utils/validations";

export async function POST(req: NextRequest) {
  try {
    await connectToDB();

    // Authentication
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Validation
    const body = await req.json();

    const result = validate(addTicketSchema, body);

    if (!result.success) {
      return NextResponse.json({ errors: result.errors }, { status: 400 });
    }

    const { subject, category, message } = result.data;

    // Create ticket
    const ticket = await TicketModel.create({
      subject,
      category,
      userID: user._id,
    });

    try {
      // Create first message
      const ticketMessage = await MessageModel.create({
        ticketID: ticket._id,
        senderID: user._id,
        message,
      });

      return NextResponse.json(
        {
          message: "Ticket created successfully",
          data: {
            ticket,
            message: ticketMessage,
          },
        },
        { status: 201 },
      );
    } catch (error) {
      // Rollback: delete ticket if message creation fails
      await TicketModel.findByIdAndDelete(ticket._id);

      throw error;
    }
  } catch (error) {
    console.error("Create ticket error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
