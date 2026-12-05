import { CiClock1 } from "react-icons/ci";
import { FaCalendarAlt, FaComment, FaQuestion, FaUser } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { LuThumbsDown, LuThumbsUp } from "react-icons/lu";

export default function Info({
  infoType,
  value,
  className,
}: {
  infoType: "user" | "comment" | "like" | "dislike" | "date" | "duration";
  value: string | number;
  className?:string;
}) {
  let Icon: IconType = FaQuestion;
  switch (infoType) {
    case "user":
      Icon = FaUser;
      break;
    case "comment":
      Icon = FaComment;
      break;
    case "like":
      Icon = LuThumbsUp;
      break;
    case "dislike":
      Icon = LuThumbsDown;
      break;
    case "date":
      Icon = FaCalendarAlt;
      break;
    case "duration":
      Icon = CiClock1;
      break;
    default:
      break;
  }

  return (
    <div className={`flex items-center gap-1 text-foreground/50 ${className}`}>
      <span className="text-sm">
        <Icon />
      </span>
      <p className="description"> {value} </p>
    </div>
  );
}
