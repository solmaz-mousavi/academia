import SectionTitle from "@/components/modules/titles/sectionTitle";
import ArticleSmThumb from "../article/templates/articleSmThumb";
import { getLimitedArticles } from "@/services/article.service";


export default async function Article() {
  const articles = await getLimitedArticles(3);
console.log(articles)
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <SectionTitle
          topTitle="Our Articles"
          mainTitle="Recent From Articles"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {articles && articles.map((item) => (
            <ArticleSmThumb {...item} key={item._id.toString()} />
          ))}
        </div>
      </div>
    </section>
  );
}
