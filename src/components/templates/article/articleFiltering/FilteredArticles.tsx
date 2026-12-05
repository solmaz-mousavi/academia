import NoData from "@/components/modules/noData/noData";
import Pagination from "@/components/modules/pagination/pagination";
import { articleFiltering } from "@/filtering/articleFiltering";
import { ArticleDataType } from "@/types/article.type";
import { SearchParams } from "next/dist/server/request/search-params";
import ArticleThumb from "../templates/articleThumb";
import ArticleList from "../templates/articleList";

export default function FilteredArticles({
  allData,
  searchParams,
}: {
  allData: ArticleDataType[];
  searchParams: SearchParams;
}) {
  const filteredArticles = articleFiltering(allData, searchParams);
  const view = searchParams.view;

  return (
    <div className="bg-background pb-10">
      <div className="container">
        <div className="flex justify-center gap-5 flex-wrap">
          {filteredArticles.data.length ? (
            filteredArticles.data.map((item) =>
              view === "grid" ? (
                <ArticleThumb key={item._id.toString()} {...item} />
              ) : (
                <ArticleList key={item._id.toString()} {...item} />
              ),
            )
          ) : (
            <NoData />
          )}
        </div>
        <div>
          <Pagination dataLength={filteredArticles.dataLength} />
        </div>
      </div>
    </div>
  );
}
