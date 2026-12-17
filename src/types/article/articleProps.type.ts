import { SearchParams } from "next/dist/server/request/search-params";
import {
  ArticlesType,
  ArticleType,
  FilterHandlerType,
  ReactionType,
  ResetFilterHandlerType,
} from "@/types";

export type ArticleFilteringProps = {
  categories: string[];
};

export type ArticleFilterItemsProps = {
  filterHandler: FilterHandlerType<string>;
  resetFilterHandler: ResetFilterHandlerType;
  showFilter: boolean;
  categories: string[];
};

export type FilteredArticlesProps = {
  allData: ArticlesType[];
  searchParams: SearchParams;
};

export type ArticleInfoProps = {
  article: ArticleType;
  initialLike?: ReactionType;
  className?: string;
};

export type ArticleSmallThumbProps = {
  title: string;
  image: string;
  createdAt: string;
};
