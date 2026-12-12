import PageTitle from "@/components/modules/titles/pageTitle";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import ArticleFiltering from "@/components/templates/article/articleFiltering/articleFiltering";
import FilteredArticles from "@/components/templates/article/articleFiltering/FilteredArticles";
import { SearchParams } from "next/dist/server/request/search-params";
import NoData from "@/components/modules/noData/noData";
import { getArticles } from "@/services/article/article.service";
import { getCategories } from "@/services/course/category.service";

export default async function Articles({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const articles = await getArticles();
  const categories = await getCategories();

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
      {articles.length > 0 ? (
        <FilteredArticles
          allData={JSON.parse(JSON.stringify(articles))}
          searchParams={sp}
        />
      ) : (
        <NoData />
      )}
    </>
  );
}
