import SectionTitle from "@/components/modules/titles/sectionTitle";
import { ArticleDataType } from "../../../types/article.type";
import ArticleThumb from "../article/templates/articleThumb";
import { getLimitedArticles } from "@/services/article.service";

export default async function Article() {
  const articles : ArticleDataType[] | null = await getLimitedArticles(3);

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Articles"
          mainTitle="Recent From Articles"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {articles && articles.map((item) => (
            <ArticleThumb {...item} key={item._id.toString()} />
          ))}
        </div>
      </div>
    </section>
  );
}
