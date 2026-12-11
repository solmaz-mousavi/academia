import ThumbImage from "@/components/modules/image/thumbImage";
import SmTitle from "@/components/modules/titles/smTitle";
import { TeacherType } from "@/types/user/user.type";

export default async function TeacherInfo({
  teacher,
  className,
}: {
  teacher: TeacherType;
  className?: string;
}) {
  const { username, email, image, education, bio } = teacher;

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

        <div className={`flex flex-col gap-1 ${className}`}>
          <SmTitle title={username} className="pb-2" />
          {email && <p className="description">contact info: {email}</p>}
          {education && <p className="description">{education}</p>}
        </div>
      </div>

      {bio && <p className="description pt-2 pb-5 text-justify">{bio}</p>}
    </>
  );
}
