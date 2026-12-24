import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import mongoose from "mongoose";

import { getUserInfo } from "@/services/user/user.service";
import { addTicketSchema } from "@/schemas";
import { TicketModel } from "@/models";

export async function POST(req: NextRequest) {
  try {
    const user = await getUserInfo();

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = await req.json();
    const result = addTicketSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: z.flattenError(result.error).fieldErrors,
        },
        { status: 400 },
      );
    }


    const ticket = await TicketModel.create({
      subject: result.data.subject,
      category: result.data.category,
      priority: result.data.priority,
      message: result.data.message,
      attachments: result.data.attachments ?? [],
      userID: new mongoose.Types.ObjectId(user._id),
    });
    
    console.log("ticket=>" ,ticket)
    return NextResponse.json(
      {
        message: "Ticket created successfully",
        ticketID: ticket._id.toString(),
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Add Ticket Error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}