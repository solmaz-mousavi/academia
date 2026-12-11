import { SmTitle } from "@/components/modules/titles";
import {ArticleModel} from "@/models";
import Link from "next/link";
import { ArticleSmallThumb } from "../article";

export default async function RecentArticles() {
  const articles = await ArticleModel.find({}, "title image createdAt").lean();
  const filteredArticles = articles.reverse().slice(0, 3);

  return (
    <div className="w-full sm:w-1/2 xl:w-1/4 p-3">
      <SmTitle title="Recent Articles" />

      {filteredArticles.map((item) => (
        <Link href="/article" key={item._id.toString()}>
          <ArticleSmallThumb {...item} />
        </Link>
      ))}
    </div>
  );
}
