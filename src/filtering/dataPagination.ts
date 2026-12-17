import { DEFAULT_PERPAGE_ARRAY } from "@/configs/filters";

export type SearchParams = {
    page?:string;
    perPage?:string;
};

export function dataPagination<T>(
  data: T[],
  searchParams: SearchParams,
  perpage?:number
) {
  const page = Math.max(1, Math.floor(Number(searchParams.page) || 1));
  const perPage = Math.min(50, Math.max(1, Math.floor(Number(searchParams.perPage) || perpage || Number(DEFAULT_PERPAGE_ARRAY[0]))));  

  const dataLength = data.length;
  const startIndex = (page - 1) * perPage;
  data = data.slice(startIndex, startIndex + perPage);

  return { data, dataLength };
}
