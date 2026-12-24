import { SmTitle } from "@/components/modules/titles";
import { CommentThumb } from "@/components/templates/comment";
import { AddCommentForm } from "@/components/templates/forms";
import PaginationFiltering from "@/components/templates/user-panel/activities/PaginationFiltering";
import { InvalidData, NoData } from "@/components/ui/no-data";
import { Pagination } from "@/components/ui/pagination";
import { dataPagination } from "@/filtering/dataPagination";
import { getComments } from "@/services/activity/comment.service";
import { getCourseComments } from "@/services/course/course.service";
import { getUserInfo } from "@/services/user/user.service";
import { isValidObjectId } from "mongoose";

type SearchParams= Promise<{ lessonID?: string; perPage?:string }>;

export default async function CommentsPage({
  params,
    searchParams,
}: {
  params: Promise<{ courseID: string }>;
    searchParams: SearchParams;
}) {


      const perPageArray = ["2", "4", "8"];
     const sp = await searchParams;

  const { courseID } = await params;
  if (!courseID || !isValidObjectId(courseID)) {
    return <InvalidData />;
  }

  const course = await getCourseComments(courseID);
  if (!course) {
    return <InvalidData />;
  }

        const paginatedComments = dataPagination(
        course.comments,
        sp,
        Number(perPageArray[0]),
      );
      const perPage = Number(sp.perPage) || Number(perPageArray[0]);
  
  return (
    <div className="relative pb-20">
            <PaginationFiltering perpage={perPageArray} className="border-none" />
      
            <div className="max-h-60 overflow-y-auto px-5">
              {paginatedComments.data.length ? (
                paginatedComments.data.map((item) => (
                  <CommentThumb
                    key={item._id.toString()}
comment={item}
                  />
                ))
              ) : (
                <NoData title="No comments yet."/>
              )}
            </div>
      
            {paginatedComments.dataLength > perPage && (
              <div className="absolute bottom-0 left-0 right-0">
                <Pagination dataLength={paginatedComments.dataLength} />
              </div>
            )}
            <div className="p-5">

            <SmTitle title="Add comment:"/>
            <AddCommentForm documentName="COURSE" documentID={courseID} />
            </div>
    </div>
  );
}
