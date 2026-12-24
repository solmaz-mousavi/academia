"use client";
import { ParamName } from "@/types";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SelectFilter } from "@/components/modules/filters";
import { DEFAULT_PERPAGE_ARRAY } from "@/configs/filters";

export default function PaginationFiltering({
  perpage = DEFAULT_PERPAGE_ARRAY,
  className,
}: {
  perpage?: string[];
  className?:string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());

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

  return (
    <div className={`flex justify-end border-b border-gray/30 pb-5 ${className}`}>
      <SelectFilter
        filterHandler={filterHandler}
        resetFilterHandler={resetFilterHandler}
        paramName="perPage"
        values={perpage}
        defaultValue={perpage[0]}
        label="per page"
      />
    </div>
  );
}
