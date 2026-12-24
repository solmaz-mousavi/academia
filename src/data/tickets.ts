import { TicketStatus } from "@/types/user/ticket.type";

export const ticketStatus: { label: string; value: TicketStatus }[] = [
  { label: "All Tickets", value: "all" },
  { label: "Open", value: "OPEN" },
  { label: "Closed", value: "CLOSED" },
] as const;

export const categoryOptions = [
  {value:"GENERAL", label: "General"},
  {value:"ACCOUNT", label: "Account"},
  {value:"COURSE", label: "Course"},
  {value:"PAYMENT", label: "Payment"},
  {value:"TECHNICAL", label: "Technical"},
  {value:"OTHER", label: "Other"},
];

export const priorityOptions = [
  {value:"LOW", label: "Low"},
  {value:"NORMAL", label: "Normal"},
  {value:"HIGH", label: "High"},
];


