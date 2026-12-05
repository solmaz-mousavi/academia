import PageTitle from "@/components/modules/titles/pageTitle";
import ArticleFiltering from "@/components/templates/article/articleFiltering/articleFiltering";
import FilteredArticles from "@/components/templates/article/articleFiltering/FilteredArticles";
import { ArticleDataType } from "@/types/article.type";
import { SearchParams } from "next/dist/server/request/search-params";
import { CategoryDataType } from "@/types/category.type";
import { getCategories } from "@/services/category.service";
import { getArticles } from "@/services/article.service";

export default async function Journal({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const articles: ArticleDataType[] = await getArticles();
  const categories: CategoryDataType[] = await getCategories();

  return (
    <>
      <PageTitle title="Journal" />
      <ArticleFiltering categories={categories.map((item) => item.title)} />
      {articles.length > 0 && (
        <FilteredArticles
          allData={JSON.parse(JSON.stringify(articles))}
          searchParams={sp}
        />
      )}
    </>
  );
}
