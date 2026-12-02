import ArticleModel from "@/models/article";
import SectionTitle from "@/components/modules/titles/sectionTitle";
import { ArticleDataType } from "../../../types/article.type";
import ArticleThumb from "../article/templates/articleThumb";

export default async function Article() {
  const articles: ArticleDataType[] = await ArticleModel.find(
    {},
    "title image desc score commentIDs createdAt"
  )
    .sort({ _id: -1 })
    .limit(3)
    .populate("categoryID", "title")
    .populate("authorID", "name")
    .lean();

  return (
    <section className="py-20 bg-bg">
      <div className="container-lg">
        <SectionTitle
          topTitle="Our Articles"
          mainTitle="Recent From Articles"
        />

        <div className="flex-center flex-wrap gap-5" data-aos="fade-up">
          {articles.map((item) => (
            <ArticleThumb {...item} key={item._id.toString()} />
          ))}
        </div>
      </div>
    </section>
  );
}
