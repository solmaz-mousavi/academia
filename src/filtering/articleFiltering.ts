import { ArticleDataType } from "@/types/article.type";
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { SearchParams } from "next/dist/server/request/search-params";

export function articleFiltering(
  data: ArticleDataType[],
  searchParams: SearchParams
) {
  const search = searchParams.search?.toString().trim().toLowerCase();
  const page = Number(searchParams.page) || 1;
  const perPage = Number(searchParams.perPage) || DEFAULT_PERPAGE;
  const category = searchParams.category;
  const sortBy = searchParams.sortBy;

  if (search) {
    data = data.filter((item) => item.title.toLowerCase().includes(search));
  }
  if (category && category !== "all") {
    data = data.filter((item) => item.categoryID.title === category);
  }
  if (sortBy) {
		data = data.sort((a, b) => b.score - a.score);
  }

  const dataLength = data.length;
  const startIndex = (page - 1) * perPage;
  data = data.slice(startIndex, startIndex + perPage);

  return { data, dataLength };
}
