import { NoData } from "@/components/modules/no-data";
import { Pagination } from "@/components/modules/pagination";
import { CommentThumb } from "@/components/templates/userpanel";
import PaginationFiltering from "@/components/templates/userpanel/activities/PaginationFiltering";
import { dataPagination, SearchParams } from "@/filtering/dataPagination";
import { getComments } from "@/services/activity/comment.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function Comments({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const user = await getUserInfo();
  if (!user) {
    redirect("/403");
  }
  const perPageArray = ["4", "8", "12"];
  const sp = await searchParams;
  const comments = await getComments();
  const paginatedComments = dataPagination(
    comments,
    sp,
    Number(perPageArray[0]),
  );
  const perPage = Number(sp.perPage) || Number(perPageArray[0]);

  return (
    <div>
      <PaginationFiltering perpage={perPageArray} />
      <div className="h-90 overflow-y-auto px-5">
        {paginatedComments.data.length ? (
          paginatedComments.data.map((item) => (
            <CommentThumb
              key={item._id}
              id={item._id}
              title={item.document.title}
              image={item.document.image}
              documentID={item.documentID}
              documentName={item.documentName}
              reaction={item.reaction}
              createdAt={item.createdAt}
              message={item.message}
            />
          ))
        ) : (
          <NoData />
        )}
      </div>

      {paginatedComments.dataLength > perPage && (
        <div className="absolute bottom-0 left-0 right-0">
          <Pagination dataLength={paginatedComments.dataLength} />
        </div>
      )}
    </div>
  );
}
