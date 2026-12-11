import PageTitle from "@/components/modules/titles/pageTitle";
import ArticleInfo from "@/components/templates/article/templates/articleInfo";
import Comments from "@/components/templates/comment/comments";
import Rate from "@/components/modules/score/Rate";
import InvalidData from "@/components/modules/noData/invalidData";
import ReactionModel from "@/models/activity/reaction.model";
import { Params } from "next/dist/server/request/params";
import { isValidObjectId } from "mongoose";
import { getArticleInfo } from "@/services/article/article.service";
import { getUserInfo } from "@/services/user/user.service";

export default async function ArticleDetails({ params }: { params: Params }) {
  const articleID = (await params).articleID?.toString();
  if (!articleID || !isValidObjectId(articleID)) {
    return <InvalidData />;
  }

  const article = await getArticleInfo(articleID);
  if (!article) {
    return <InvalidData />;
  }
  const { title, comments } = article;

  const user = await getUserInfo();
  const like = user
    ? await ReactionModel.findOne({
        userID: user._id,
        documentID: articleID,
        documentName: "ARTICLE",
      })
        .select("reaction")
        .lean()
    : null;
  const initialLike = like?.reaction;

  return (
    <div>
      <PageTitle
        title={title}
        breadCrumpReplace={[{ value: articleID, replace: title }]}
      />
      <div className="container py-10 px-5 md:px-0">
        <ArticleInfo article={article} initialLike={initialLike} />

        <div className="w-full md:w-1/2">
          <Rate documentID={articleID} documentName="ARTICLE" />
          <Comments comments={comments} courseID={articleID} />
        </div>
      </div>
    </div>
  );
}
