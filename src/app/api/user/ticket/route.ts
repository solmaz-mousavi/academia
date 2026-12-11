import { NextRequest, NextResponse } from "next/server";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";
import { createTicketSchema } from "@/schemas/user/ticket.schema";
import { validate } from "@/utils/validations";
import TicketModel from "@/models/user/ticket.model";
import TicketMessageModel from "@/models/user/message.model";

export async function POST(req: NextRequest) {
  try {
    await connectToDB();

    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const result = validate(createTicketSchema, body);

    if (!result.success) {
      return NextResponse.json(
        { message: "Invalid data", errors: result.errors },
        { status: 400 }
      );
    }

    const { subject, category, message } = result.data;

    const ticket = await TicketModel.create({
      subject,
      category,
      userID: user._id,
    });

    try {
      await TicketMessageModel.create({
        ticketID: ticket._id,
        senderID: user._id,
        message,
      });
    } catch (error) {
      // Rollback the ticket if message creation fails
      await TicketModel.findByIdAndDelete(ticket._id);
      throw error;
    }

    return NextResponse.json(
      {
        message: "Ticket created successfully",
        ticketID: ticket._id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create ticket error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}