import Image from "next/image";
import { TeacherDataType } from "../../../types/teacher.type";
import Score from "@/components/modules/score/Score";
import NoProfile from "@/components/modules/image/noProfile";
import SmTitle from "@/components/modules/titles/smTitle";
import LinkToDetails from "@/components/modules/links/linkToDetails";

export default function TeacherThumb({
  teacher,
}: {
  teacher: TeacherDataType;
}) {
  const { _id, username, image, education, score, teachingCourseIDs } = teacher;

  return (
    <div className="relative flex flex-col justify-start items-center rounded-sm bg-pureBackground shadow pb-15 h-122 min-w-60 w-60 text-center">
      <div className="flex-center w-full min-h-80 rounded-t-sm overflow-hidden mb-2.5 relative">
        {image ? (
          <Image
            src={image}
            alt={username}
            fill={true}
            className="object-cover"
            sizes="360px"
          />
        ) : (
          <NoProfile />
        )}
      </div>
      <SmTitle title={username} />
      <Score score={score} />
      {education && <p className="desc mb-2">{education}</p>}
      <p className="description text-base">{teachingCourseIDs?.length || "no "} courses</p>
      <div className="absolute bottom-4 right-4">
        <LinkToDetails
          route={`/team/${_id}`}
          title="See More Details"
          className="text-primary"
        />
      </div>
    </div>
  );
}
