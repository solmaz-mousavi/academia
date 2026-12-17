import Pagination from "@/components/ui/pagination/Pagination";
import { articleFiltering } from "@/filtering/articleFiltering";
import { NoData } from "@/components/ui/no-data";
import { ArticleThumb, ArticleList } from "@/components/templates/article";
import { FilteredArticlesProps } from "../../../../types/article/articleProps.type";

export default function FilteredArticles({
  allData,
  searchParams,
}: FilteredArticlesProps) {
  const filteredArticles = articleFiltering(allData, searchParams);
  const view = searchParams.view;

  return (
    <div className="bg-background pb-10">
      <div className="container">
        <div className="flex justify-center gap-5 flex-wrap">
          {filteredArticles.data.length ? (
            filteredArticles.data.map((item) =>
              view === "grid" ? (
                <ArticleThumb key={item._id.toString()} article={{...item}} />
              ) : (
                <ArticleList key={item._id.toString()} article={{...item}} />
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
