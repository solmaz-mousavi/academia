"use client"
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type PaginationPropsType = {
  dataLength: number;
};

export default function Pagination({ dataLength }: PaginationPropsType) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sp = new URLSearchParams(searchParams?.toString());

  const page = Number(searchParams.get("page")) || 1;
  const perPage = Number(searchParams.get("perPage")) || DEFAULT_PERPAGE;

  // ---- Create an array where the length corresponds to the number of pages
  const pages = Array.from(Array(Math.ceil(dataLength / perPage)).keys());

  function pageHandler(value: string) {
    sp.set("page", value);
    router.replace(`${pathname}?${sp.toString()}`, { scroll: false });
  }

  return (
    <div className="flex justify-center gap-2 py-5">
      {pages &&
        pages.map((item) => (
          <div
            key={item}
            className={`flex justify-center items-center bg-gray text-background p-2 rounded-sm cursor-pointer ${
              item + 1 === page ? "bg-primary" : ""
            }`}
            onClick={() => pageHandler((item + 1).toString())}
          >
            {item + 1}
          </div>
        ))}
    </div>
  );
}
