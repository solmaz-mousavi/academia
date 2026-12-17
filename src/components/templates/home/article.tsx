import SectionTitle from "@/components/modules/titles/SectionTitle";
import ArticleSmThumb from "../article/templates/ArticleSmThumb";
import { getLimitedArticles } from "@/services/article/article.service";

export default async function Article() {
  const articles = await getLimitedArticles(3);

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Articles"
          mainTitle="Recent From Articles"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {articles &&
            articles.map((item) => (
              <ArticleSmThumb article={{ ...item }} key={item._id.toString()} />
            ))}
        </div>
      </div>
    </section>
  );
}
