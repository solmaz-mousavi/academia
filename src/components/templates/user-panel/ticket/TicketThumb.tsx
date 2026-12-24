import { Info } from "@/components/ui/info";
import { TicketType } from "@/types/user/user.type";
import { SmTitle } from "@/components/modules/titles";
import { Status } from "@/components/ui/badge";

export default async function TicketThumb({ ticket }: { ticket: TicketType }) {
  const {
    subject,
    category,
    priority,
    status,
    messages,
    message,
    createdAt,
    updatedAt,
  } = ticket;
  // const messages =
  return (
    <div className="relative border-b border-gray/20 py-5 bg-pure-background">
      <Status
        className="absolute right-5 top-5"
        color={
          priority == "LOW"
            ? "#1eb2a6"
            : priority == "HIGH"
              ? "#d31f37"
              : "#666"
        }
      >
        {priority}
      </Status>
      <div className="absolute right-5 bottom-5 flex items-center gap-2">
        <p className="description">Last modified:</p>
        <Info infoType="date" value={updatedAt.toDateString()} />
      </div>

      <div className="flex items-center gap-2">
        <SmTitle title={subject} />

        <Status color={status == "OPEN" ? "#d31f37" : "#1eb2a6"}>
          {status}
        </Status>
        <Info infoType="date" value={createdAt.toDateString()} />
      </div>
      <p className="text-foreground/60 font-semibold">category: {category}</p>
      <p className="description">{message}</p>
    </div>
  );
}
