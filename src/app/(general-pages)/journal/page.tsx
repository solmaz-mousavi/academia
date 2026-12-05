import PageTitle from "@/components/modules/titles/pageTitle";
import ArticleFiltering from "@/components/templates/article/articleFiltering/articleFiltering";
import FilteredArticles from "@/components/templates/article/articleFiltering/FilteredArticles";
import { ArticleDataType } from "@/types/article.type";
import { SearchParams } from "next/dist/server/request/search-params";
import { CategoryDataType } from "@/types/category.type";
import { getCategories } from "@/services/category.service";
import { getArticles } from "@/services/article.service";
import SectionTitle from "@/components/modules/titles/sectionTitle";

export default async function Journal({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const articles = await getArticles();
  const categories: CategoryDataType[] = await getCategories();

  return (
    <>
      <PageTitle title="Journal" />
      <div className="container">
        <SectionTitle mainTitle="We try to gather the best Professional Articles for you" />
        <p className="description text-justify mt-4 px-1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          eleifend, leo nec blandit sagittis, velit velit ultrices dui, eu
          pretium arcu enim vel ligula. Mauris dolor nisl, luctus at auctor ac,
          porttitor id ipsum. Sed ut eros vel sem tempor suscipit. Proin vitae
          ipsum ex. Nam fringilla magna non massa ullamcorper viverra. Nullam
          eget sapien sem. Phasellus faucibus metus vitae lobortis cursus. In
          dapibus lacinia nulla eu eleifend. Aenean pellentesque, neque vitae
          lobortis interdum, mauris orci efficitur risus, vestibulum sodales
          lectus est eget odio. Etiam nulla diam, consectetur eu varius sit
          amet, fringilla ac ligula. Curabitur faucibus nulla non diam egestas,
          vel molestie metus feugiat. Aliquam facilisis purus non quam bibendum
          congue id ut ipsum. Cras auctor urna justo, ac tempor nisl semper sit
          amet.
        </p>
      </div>
      <ArticleFiltering categories={categories.map((item) => item.title)} />
      {articles && articles.length > 0 && (
        <FilteredArticles
          allData={JSON.parse(JSON.stringify(articles))}
          searchParams={sp}
        />
      )}
    </>
  );
}
