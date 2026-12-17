import {
  CourseProgress,
  CoursesType,
  ParamName,
} from "@/types";
import { DEFAULT_PERPAGE } from "@/configs/filters";

export type SearchParams = Record<ParamName, string | string[] | undefined>;
export const getFinalPrice = (course: CoursesType) =>
  course.price * (1 - course.discountPercent / 100);
export function courseFiltering(
  data: CoursesType[],
  searchParams: SearchParams,
) {
  const search = searchParams.search?.toString().trim().toLowerCase();
  const page = Math.max(1, Math.floor(Number(searchParams.page) || 1));
  const perPage = Math.min(
    50,
    Math.max(1, Math.floor(Number(searchParams.perPage) || DEFAULT_PERPAGE)),
  );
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
        data = [...data].sort((a, b) => b.score - a.score);
        break;
      case "max discount":
        data = data.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case "max price":
        data = data.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
        break;
      case "min price":
        data = data.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
        break;

      default:
        break;
    }
  }
  if (hasDiscount === "true") {
    data = data.filter((item) => item.discountPercent > 0);
  }
  if (!Number.isNaN(maxPrice) && searchParams.maxPrice !== undefined) {
    data = data.filter((item) => getFinalPrice(item) <= maxPrice);
  }

  const dataLength = data.length;
  const startIndex = (page - 1) * perPage;
  data = data.slice(startIndex, startIndex + perPage);

  return { data, dataLength };
}

export function courseStatusFiltering(
  data: CourseProgress[],
  searchParams: SearchParams,
) {
  const search = searchParams.search?.toString().trim().toLowerCase();
  const page = Math.max(1, Math.floor(Number(searchParams.page) || 1));
  const perPage = Math.min(
    50,
    Math.max(1, Math.floor(Number(searchParams.perPage) || DEFAULT_PERPAGE)),
  );
  const category = searchParams.category;
  const status = searchParams.status;

  if (search) {
    data = data.filter((item) => item.title.toLowerCase().includes(search));
  }

  if (category && category !== "all") {
    data = data.filter((item) => item.categoryID.title === category);
  }

  if (status && status !== "all") {
    if (status === "completed") {
      data = data.filter((item) => item.progress == 100);
    } else if (status === "notstarted") {
      data = data.filter((item) => item.progress == 0);
    } else if (status === "inprogress") {
      data = data.filter((item) => item.progress < 100 && item.progress > 0);
    }
  }

  const dataLength = data.length;
  const startIndex = (page - 1) * perPage;
  data = data.slice(startIndex, startIndex + perPage);

  return { data, dataLength };
}
