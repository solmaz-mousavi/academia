import { SmTitle } from "@/components/modules/titles";
import Link from "next/link";
import { LuBell, LuMail, LuSearch } from "react-icons/lu";

export default function Welcome({ username }: { username: string }) {
  return (
    <div className="card-solid py-4 px-6 flex items-center justify-between mb-5">
      <div>
        <SmTitle
          title={`Welcome back, ${username}!`}
          className="text-foreground/80"
        />
        <p className="description">Lets learn something new today!</p>
      </div>
      <div className="text-foreground/80 flex items-center gap-2">
        {/* global search  */}

        <div className="flex items-center gap-2 border border-foreground/10 shadow-sm rounded-md h-10 py-2 px-4">
          <input type="text" placeholder="search" />
          <LuSearch className="size-6" />
        </div>

        <Link href="/userpanel/tickets" title="tickets">
          <LuMail className="border border-foreground/10 shadow-sm rounded-md size-10 p-2" />
        </Link>
        <Link href="/userpanel/notifications" title="notifications">
          <LuBell className="border border-foreground/10 shadow-sm rounded-md size-10 p-2" />
        </Link>
      </div>
    </div>
  );
}
