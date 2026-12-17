import { NoData } from "@/components/modules/no-data";
import { PanelTitle } from "@/components/modules/titles";
import { getUserTickets } from "@/services/user/ticket.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function TicketsPage() {
  const user = await getUserInfo();

  if (!user) redirect("/login");

  const tickets = await getUserTickets(user._id.toString());

  return (
    <div className="h-[calc(100%-152px)] px-2">
      <PanelTitle title="My Tickets" description="Manage your tickets here." />

      {tickets.length > 0 ? (
        <div className="card-blur h-full pb-5 after:rounded-b-none">
      {tickets.map( item => (
        <div key={item._id.toString()}>


{item.subject}
{item.category}
{item.priority}
{item.status}
{item.userID}
{item.assignedTo}
{item.lastMessageAt.toDateString()}
{/* {item.closedAt} */}



        </div>
      ))}
        </div>
      ) : (
        <NoData />
      )}


      


    </div>
  );
}