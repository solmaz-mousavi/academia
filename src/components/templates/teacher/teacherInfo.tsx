import { TeacherDataType } from "../../../types/teacher.type";
import ThumbImage from "@/components/modules/image/thumbImage";
import Info from "@/components/modules/info/Info";
import Score from "@/components/modules/score/Score";
import SmTitle from "@/components/modules/titles/smTitle";
import TeacherCourses from "./teacherCourses";

export default async function TeacherInfo({
  teacher,
  className,
}: {
  teacher: TeacherDataType;
  className?: string;
}) {
  const {
    username,
    email,
    image,
    education,
    bio,
    score,
    teachingCourseIDs,
    createdAt,
    commentIDs,
  } = teacher;

  return (
    <>
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="w-full sm:w-40">
          <ThumbImage
            image={image}
            sizes="500px"
            position="top"
            className="h-40 rounded-sm"
          />
        </div>
        <div>
          <div className={`flex flex-col gap-1 ${className}`}>
            <SmTitle title={username} className="pb-2" />
            {email && <p className="desc">{email}</p>}
            {education && <p className="desc">{education}</p>}
            <Info
              infoType="date"
              value={`member since ${createdAt.toString().slice(0, 10)}`}
            />
            <Score score={score} />
            <Info
              infoType="comment"
              value={`${commentIDs?.length || "no"} comments`}
            />
          </div>
        </div>
      </div>

      {bio && <p className="desc pt-2 pb-5 text-justify">{bio}</p>}
      <SmTitle
        title={`${username} is teaching these courses:`}
        className="pb-2"
      />

      <TeacherCourses teachingCourseIDs={teachingCourseIDs} />
    </>
  );
}
