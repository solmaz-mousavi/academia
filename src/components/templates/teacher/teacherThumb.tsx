import Image from "next/image";
import NoProfile from "@/components/modules/image/noProfile";
import SmTitle from "@/components/modules/titles/smTitle";
import LinkToDetails from "@/components/modules/links/linkToDetails";
import { TeachersType } from "@/types/user/user.type";

export default function TeacherThumb({
  teacher,
}: {
  teacher: TeachersType;
}) {
  const { _id, username, image, education, teachingCoursesCount } = teacher;

  return (
    <div className="relative flex flex-col justify-start items-center rounded-sm bg-pureBackground shadow pb-15 h-110 min-w-60 w-60 text-center">
      <div className="flex-center w-full h-70 rounded-t-sm overflow-hidden mb-2.5 relative">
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
      {education && <p className="description mb-2">{education}</p>}
      <p className="description text-base">{teachingCoursesCount || "no "} courses</p>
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
