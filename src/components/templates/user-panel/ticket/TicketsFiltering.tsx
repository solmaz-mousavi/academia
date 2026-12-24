"use client";
import { ParamName } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SelectFilter } from "@/components/modules/filters";
import { ticketStatus } from "@/data/tickets";

export default function TicketFiltering() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());
  const defaultStatus = searchParams.get("status") || "all";

  function filterHandler<T extends string>(paramName: ParamName, value: T) {
    sp.set(paramName, value);
    if (paramName !== "page") {
      sp.set("page", "1");
    }
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  function resetFilterHandler(paramName: ParamName) {
    sp.delete(paramName);
    if (paramName !== "page") {
      sp.set("page", "1");
    }
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  function statusHandler(value: string) {
    if (value === "all") {
      resetFilterHandler("status");
    } else {
      filterHandler("status", value);
    }
  }

  return (
    <div className="flex items-center justify-between pb-5 border-b border-gray/20">
      <div className={`flex flex-wrap`}>
        {ticketStatus.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => statusHandler(item.value)}
            className={`px-6 py-1 text-foreground/60 cursor-pointer ${
              defaultStatus === item.value
                ? "font-bold border! border-gray/40! shadow-sm rounded-md bg-primary/10"
                : ""
            }`}
            onChange={() => filterHandler("status", item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <SelectFilter
        filterHandler={filterHandler}
        resetFilterHandler={resetFilterHandler}
        paramName="perPage"
        values={["4", "8", "12"]}
        defaultValue="4"
        label="per page"
      />
    </div>
  );
}
