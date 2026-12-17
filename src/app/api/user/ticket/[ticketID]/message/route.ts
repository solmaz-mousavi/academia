import { NextRequest, NextResponse } from "next/server";
import {MessageModel,TicketModel} from "@/models";
import { addMessageSchema, objectIdSchema} from "@/schemas";
import connectToDB from "@/utils/db";
import { getUserInfo } from "@/services/user/user.service";
import { validate } from "@/utils/validations";

type Props = {
  params: Promise<{ id: string }>;
};

export async function POST(req: NextRequest, { params }: Props) {
  try {
    await connectToDB();

    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const idResult = validate(objectIdSchema, id);

    if (!idResult.success) {
      return NextResponse.json(
        { message: "Invalid ticket ID" },
        { status: 400 },
      );
    }

    const ticket = await TicketModel.findById(id);

    if (!ticket) {
      return NextResponse.json(
        { message: "Ticket not found" },
        { status: 404 },
      );
    }

    // Only ticket owner or admin can send messages
    const isAdmin = user.role === "ADMIN";
    const isOwner = ticket.userID.toString() === user._id.toString();

    if (!isAdmin && !isOwner) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    if (ticket.status === "CLOSED") {
      return NextResponse.json(
        { message: "This ticket is closed" },
        { status: 400 },
      );
    }

    const body = await req.json();

    const result = validate(addMessageSchema, body);

    if (!result.success) {
      return NextResponse.json({ errors: result.errors }, { status: 400 });
    }

    const ticketMessage = await MessageModel.create({
      ticketID: ticket._id,
      senderID: user._id,
      message: result.data.message,
    });

    return NextResponse.json(
      {
        message: "Message sent successfully",
        data: ticketMessage,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Send ticket message error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
