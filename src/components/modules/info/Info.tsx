import { CiClock1 } from "react-icons/ci";
import {
  FaCalendarAlt,
  FaComment,
  FaHeart,
  FaQuestion,
  FaUser,
} from "react-icons/fa";
import { IconType } from "react-icons/lib";

export default function Info({
  infoType,
  value,
}: {
  infoType: "user" | "comment" | "heart" | "date" | "duration";
  value: string | number;
}) {
  let Icon: IconType = FaQuestion;
  switch (infoType) {
    case "user":
      Icon = FaUser;
      break;
    case "comment":
      Icon = FaComment;
      break;
    case "heart":
      Icon = FaHeart;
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
    <div className="flex items-center gap-1">
      <span className="text-foreground/50 text-sm">
        <Icon />
      </span>
      <p className="description text-foreground/50"> {value} </p>
    </div>
  );
}
