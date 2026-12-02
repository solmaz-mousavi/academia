import PageTitle from "@/components/modules/titles/pageTitle";
import ArticleInfo from "@/components/templates/article/templates/articleInfo";
import Comments from "@/components/templates/comment/comments";
import InvalidData from "@/components/modules/noData/invalidData";
import { Params } from "next/dist/server/request/params";
import { isValidObjectId } from "mongoose";
import { getLimitedComments } from "@/utils/getComments";
import { ArticleDataType } from "@/types/article.type";
import { getArticleInfo } from "@/utils/getArticles";

export default async function ArticleDetails({ params }: { params: Params }) {
  const articleID = (await params).articleID?.toString();
  if (!articleID || !isValidObjectId(articleID)) {
    return <InvalidData />;
  }

  const article: ArticleDataType | null = await getArticleInfo(articleID);
  if (!article) {
    return <InvalidData />;
  }
  const { _id, title } = article;

  const comments = await getLimitedComments("ARTICLE", _id.toString());

  return (
    <div>
      <PageTitle
        title="Journal Details"
        breadCrumpReplace={[{ value: _id.toString(), replace: title }]}
      />
      <div className="container-lg py-10 px-5 md:px-0">
        <ArticleInfo article={article} />

        {comments && (
          <Comments
            comments={comments}
            documentName="ARTICLE"
            documentID={_id.toString()}
          />
        )}
      </div>
    </div>
  );
}
