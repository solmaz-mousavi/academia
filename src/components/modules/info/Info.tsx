import { CiClock1 } from "react-icons/ci";
import { FaCalendarAlt, FaComment, FaQuestion, FaUser } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import {
  LuBookOpen,
  LuFileText,
  LuGraduationCap,
  LuMail,
  LuPhone,
  LuThumbsDown,
  LuThumbsUp,
} from "react-icons/lu";

type InfoType =
  | "user"
  | "comment"
  | "like"
  | "dislike"
  | "date"
  | "duration"
  | "email"
  | "phone"
  | "education"
  | "bio"
  | "course";
export default function Info({
  infoType,
  value,
  className,
}: {
  infoType: InfoType;
  value: string | number;
  className?: string;
}) {
  const iconMap: Record<InfoType, IconType> = {
    user: FaUser,
    comment: FaComment,
    like: LuThumbsUp,
    dislike: LuThumbsDown,
    date: FaCalendarAlt,
    duration: CiClock1,
    email: LuMail,
    phone: LuPhone,
    education: LuGraduationCap,
    bio: LuFileText,
    course: LuBookOpen,
  };
  const Icon = iconMap[infoType];
  return (
    <div className={`flex items-center gap-1 text-foreground/50 ${className}`}>
      <span className="text-sm">
        <Icon />
      </span>
      <p className="text-foreground/60 text-sm"> {value} </p>
    </div>
  );
}
