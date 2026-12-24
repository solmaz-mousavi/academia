import { NoData } from "@/components/ui/no-data";
import { Pagination } from "@/components/ui/pagination";
import { ReactionThumb } from "@/components/templates/user-panel";
import PaginationFiltering from "@/components/templates/user-panel/activities/PaginationFiltering";
import { dataPagination, SearchParams } from "@/filtering/dataPagination";
import { getReactions } from "@/services/activity/reaction.service";
import { getUserInfo } from "@/services/user/user.service";
import { redirect } from "next/navigation";

export default async function Reactions({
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
  const reactions = await getReactions();
  const paginatedReactions = dataPagination(
    reactions,
    sp,
    Number(perPageArray[0]),
  );
  const perPage = Number(sp.perPage) || Number(perPageArray[0]);

  return (
    <div>
      <PaginationFiltering perpage={perPageArray} />
      <div className="h-90 overflow-y-auto px-5">
        {paginatedReactions.data.length ? (
          paginatedReactions.data.map((item) => (
            <ReactionThumb
              key={item._id}
              title={item.document.title}
              image={item.document.image}
              documentID={item.documentID.toString()}
              documentName={item.documentName}
              reaction={item.reaction}
              updatedAt={item.updatedAt}
            />
          ))
        ) : (
          <NoData />
        )}
      </div>
      {paginatedReactions.dataLength > perPage && (
        <div className="absolute bottom-0 left-0 right-0">
          <Pagination dataLength={paginatedReactions.dataLength} />
        </div>
      )}
    </div>
  );
}
