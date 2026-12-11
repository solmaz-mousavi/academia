import NoData from "@/components/modules/noData/noData";
import { hexco } from "@/configs/fonts";
import { getUserInfo, getComments} from "@/services";
import { redirect } from "next/navigation";
import CommentThumb from "@/components/templates/userpanel/reaction/CommentThumb";

export default async function Comments() {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }

  const comments = await getComments();

  return (
    <div className="container py-10" data-aos="fade-in">
      <h1
        className={`${hexco.className} text-foreground/80 text-3xl md:text-5xl lg:text-5xl font-bold tracking-tight text-wrap`}
      >
        My Comments:
      </h1>
      <p>
        Manage your comments for documents.
      </p>

      {comments.length > 0 ? (
        <div className="card bg-background">
          {comments.map((item) => (
            <CommentThumb
              key={item._id}
              id={item._id}
              title={item.document.title}
              documentID={item.documentID}
              documentName={item.documentName}
              reaction={item.reaction}
              createdAt={item.createdAt}
              message={item.message}
            />
          ))}
        </div>
      ) : (
        <NoData className="*:text-white!" />
      )}



    </div>
  );
}
