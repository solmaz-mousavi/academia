import { CourseDataType } from "@/types/course.type";
import { DEFAULT_PERPAGE } from "@/configs/filters";
import { SearchParams } from "next/dist/server/request/search-params";

export function courseFiltering(
  data: CourseDataType[],
  searchParams: SearchParams
) {
  const search = searchParams.search?.toString().trim().toLowerCase();
  const page = Number(searchParams.page) || 1;
  const perPage = Number(searchParams.perPage) || DEFAULT_PERPAGE;
  const category = searchParams.category;
  const sortBy = searchParams.sortBy;
  const hasDiscount = searchParams.hasDiscount;
  const maxPrice = Number(searchParams.maxPrice);

  if (search) {
    data = data.filter((item) => item.title.toLowerCase().includes(search));
  }
  if (category && category !== "all") {
    data = data.filter((item) => item.categoryID.title === category);
  }
  if (sortBy) {
    switch (sortBy) {
      case "best score":
        data = data.sort((a, b) => b.score - a.score);
        break;
      case "max discount":
        data = data.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case "max price":
        data = data.sort(
          (a, b) =>
            b.price * (1 - b.discountPercent / 100) -
            a.price * (1 - a.discountPercent / 100)
        );
        break;
      case "min price":
        data = data.sort((a, b) => a.price - b.price);
        break;

      default:
        break;
    }
  }
  if (hasDiscount === "true") {
    data = data.filter((item) => item.discountPercent > 0);
  }
  if (maxPrice) {
    data = data.filter((item) => item.price <= maxPrice);
  }

  const dataLength = data.length;
  const startIndex = (page - 1) * perPage;
  data = data.slice(startIndex, startIndex + perPage);

  return { data, dataLength };
}
