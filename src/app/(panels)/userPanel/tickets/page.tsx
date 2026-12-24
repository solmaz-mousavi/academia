import { PanelTitle, SmTitle } from "@/components/modules/titles";
import { Pagination } from "@/components/ui/pagination";
import { getUserInfo } from "@/services/user/user.service";
import TicketThumb from "@/components/templates/user-panel/ticket/TicketThumb";
import { redirect } from "next/navigation";
import {
  getUserTickets,
  TicketSearchParams,
} from "@/services/user/ticket.service";
import { NoData } from "@/components/ui/no-data";
import TicketFiltering from "@/components/templates/user-panel/ticket/TicketsFiltering";
import { AddTicketForm } from "@/components/templates/forms";

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<TicketSearchParams>;
}) {
  const user = await getUserInfo();
  if (!user) redirect("/login");
  const params = await searchParams;
  const { tickets, pagination } = await getUserTickets(user._id, params);


  return (
    <div className="px-10 py-5">
      <PanelTitle title="My Tickets" description="Manage your tickets here." />

      <div className="card-solid p-5">
        <TicketFiltering />

        <div className="max-h-100 overflow-y-auto px-5">
          {tickets.length > 0 ? (
            tickets.map((item) => (
              <TicketThumb key={item._id.toString()} ticket={item} />
            ))
          ) : (
            <NoData />
          )}
        </div>
        {pagination.totalTickets > 0 && (
          <Pagination dataLength={pagination.totalTickets} />
        )}
      </div>

        <div className="card-solid p-5">
          <SmTitle title="Add ticket:" />
          <AddTicketForm/>
        </div>
    </div>
  );
}
