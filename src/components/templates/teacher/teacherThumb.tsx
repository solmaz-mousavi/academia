import { ImageWrapper } from "@/components/ui/image";
import { TeachersType } from "@/types";
import Link from "next/link";

export default function TeacherThumb({ teacher }: { teacher: TeachersType }) {
  const { _id, username, image, education, teachingCoursesCount } = teacher;

  return (
    <Link href={`/team/${_id}`} className="overflow-hidden rounded-md">
      <ImageWrapper
        className="w-60 h-90 hover:scale-105 transition duration-500" filter="gradient"
        src={image}
      >
        <p className="card-solid absolute top-3 left-3 px-3 py-2 description text-primary">
          {username}
        </p>
        <div className="absolute bottom-3 right-3">
          {education && <p className="description text-white">{education}</p>}

          <p className="description text-white">
            {teachingCoursesCount || "no "} courses
          </p>
        </div>
      </ImageWrapper>
    </Link>
  );
}
