import { ticketStatus } from "@/data/tickets";
import { TicketModel } from "@/models";
import MessageModel from "@/models/user/message.model";
import { AddTicketInput } from "@/schemas/user/ticket.schema";
import { TicketStatus } from "@/types/user/ticket.type";
import { TicketType } from "@/types/user/user.type";
import mongoose from "mongoose";

export type TicketSearchParams = {
  page?: string;
  perPage?: string;
  status?: TicketStatus;
};

export type UserTicketsResponse = {
  tickets: TicketType[];
  pagination: {
    totalTickets: number;
    totalPages: number;
    currentPage: number;
    perPage: number;
  };
};

const DEFAULT_PERPAGE = 10;

export async function getUserTickets(
  userID: string,
  searchParams: TicketSearchParams,
): Promise<UserTicketsResponse> {
  const page = Math.max(1, Math.floor(Number(searchParams.page) || 1));

  const perPage = Math.min(
    50,
    Math.max(
      1,
      Math.floor(Number(searchParams.perPage) || DEFAULT_PERPAGE),
    ),
  );

  const filter: Record<string, unknown> = {
    userID: new mongoose.Types.ObjectId(userID),
  };

  const status = searchParams.status?.toString().trim();

  const validStatus = ticketStatus.find(
    (item) => item.value === status,
  );

  if (validStatus && validStatus.value !== "all") {
    filter.status = validStatus.value;
  }

  const [tickets, totalTickets] = await Promise.all([
    TicketModel.find(filter)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * perPage)
      .limit(perPage)
      .populate({
        path: "messages",
        options: { sort: { createdAt: 1 } },
      })
      .lean({ virtuals: true }),

    TicketModel.countDocuments(filter),
  ]);

  const formattedTickets = tickets.map((ticket) => ({
    ...ticket,
    messagesCount: ticket.messages.length,
    lastMessage: ticket.messages.at(-1) ?? null,
  }));

  return {
    tickets: formattedTickets,
    pagination: {
      totalTickets,
      totalPages: Math.ceil(totalTickets / perPage),
      currentPage: page,
      perPage,
    },
  };
}


      export async function addTicket(
  userID: string,
  data: AddTicketInput,
) {
  const ticket = await TicketModel.create({
    subject: data.subject,
    category: data.category,
    message:data.message,
    priority: data.priority,
    attachments: data.attachments,
    userID: new mongoose.Types.ObjectId(userID),
  });

  try {
    await MessageModel.create({
      ticketID: ticket._id,
      senderID: new mongoose.Types.ObjectId(userID),
      message: data.message,
      attachments: data.attachments,
    });

    return ticket._id.toString();
  } catch (error) {
    // Rollback: delete the created ticket
    await TicketModel.findByIdAndDelete(ticket._id);

    throw error;
  }
}
