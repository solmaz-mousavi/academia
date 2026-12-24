import { SmTitle } from "@/components/modules/titles";
import { ImageWrapper } from "@/components/ui/image";
import { TeachersType } from "@/types";
import Link from "next/link";

export default function TeacherThumb({ teacher }: { teacher: TeachersType }) {
  const { _id, username, image, education, teachingCoursesCount } = teacher;

  return (
    <Link href={`/team/${_id}`} className="overflow-hidden rounded-md">
      <ImageWrapper
        className="w-60 h-90 hover:scale-105 transition duration-500"
        src={image}
      >
        <p className="card-solid absolute top-3 left-3 px-3 py-2 description text-primary">
          {username}
        </p>
      </ImageWrapper>
      <div className="flex-center flex-col">
        {education && <SmTitle title={education} />}

        <p className="description text-base font-semibold">
          {teachingCoursesCount || "no "} courses
        </p>
      </div>
    </Link>
  );
}
