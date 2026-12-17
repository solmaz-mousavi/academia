import { ImageWrapper } from "@/components/ui/image";
import { SmTitle } from "@/components/modules/titles";
import { TeacherInfoProps } from "@/types/components/sidebar.type";

export default async function TeacherInfo({
  teacher,
  className,
}: TeacherInfoProps) {
  const { username, email, image, education, bio } = teacher;

  return (
    <>
      <div className="flex gap-5 flex-col items-center md:flex-row md:items-start">
        <div className="w-full sm:w-40">
          <ImageWrapper
            src={image}
            sizes="500px"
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
